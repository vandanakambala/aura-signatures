import { useEffect, useMemo, useState } from 'react';
import { Download, LogOut, Phone, RefreshCw, Search, ShieldCheck, ShieldAlert, ShieldPlus, MessageCircle, Calendar, X, Check, XCircle, Clock, Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { formatDisplayDate, formatTime } from '@/lib/whatsapp';

type Booking = {
  id: string;
  booking_reference: string;
  customer_name: string;
  customer_phone: string;
  pickup_location: string;
  destination: string;
  pickup_at: string;
  return_date: string | null;
  vehicle: string;
  trip_type: string;
  passengers: number | null;
  special_requirements: string | null;
  status: string;
  created_at: string;
};

type Enquiry = {
  id: string;
  enquiry_type: string;
  customer_name: string;
  customer_phone: string;
  details: Record<string, unknown>;
  status: string;
  created_at: string;
};

const statuses = ['New', 'Pending', 'Confirmed', 'Completed', 'Cancelled'];

type AuthState = 'loading' | 'signed-out' | 'admin' | 'denied';

export function Admin() {
  const [authState, setAuthState] = useState<AuthState>('loading');
  const [sessionEmail, setSessionEmail] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [dataError, setDataError] = useState('');

  // First-time admin setup
  const [setupMode, setSetupMode] = useState(false);
  const [setupEmail, setSetupEmail] = useState('');
  const [setupPassword, setSetupPassword] = useState('');
  const [setupConfirm, setSetupConfirm] = useState('');
  const [setupError, setSetupError] = useState('');
  const [setupBusy, setSetupBusy] = useState(false);

  async function loadData() {
    setLoading(true);
    setDataError('');
    const [bookingResult, enquiryResult] = await Promise.all([
      supabase.from('bookings').select('*').order('created_at', { ascending: false }),
      supabase.from('enquiries').select('*').order('created_at', { ascending: false }),
    ]);
    if (bookingResult.error || enquiryResult.error) {
      console.error('admin data load failed', bookingResult.error ?? enquiryResult.error);
      setDataError('Could not load dashboard data. Your account may not have admin access.');
    } else {
      setBookings((bookingResult.data ?? []) as Booking[]);
      setEnquiries((enquiryResult.data ?? []) as Enquiry[]);
    }
    setLoading(false);
  }

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      const user = data.session?.user;
      const email = user?.email ?? '';
      setSessionEmail(email);
      const isAdmin = (user?.app_metadata?.role ?? '') === 'admin';
      setAuthState(isAdmin ? 'admin' : email ? 'denied' : 'signed-out');
      if (isAdmin) void loadData();
    });
    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      void (async () => {
        if (!active) return;
        const user = nextSession?.user;
        const email = user?.email ?? '';
        setSessionEmail(email);
        const isAdmin = (user?.app_metadata?.role ?? '') === 'admin';
        setAuthState(isAdmin ? 'admin' : email ? 'denied' : 'signed-out');
        if (isAdmin) await loadData();
        else {
          setBookings([]);
          setEnquiries([]);
        }
      })();
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function signIn(event: React.FormEvent) {
    event.preventDefault();
    setAuthBusy(true);
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      console.error('admin sign in failed', error);
      setAuthError(error.message || 'Sign-in failed. Check your email and password.');
    }
    setAuthBusy(false);
  }

  async function createFirstAdmin(event: React.FormEvent) {
    event.preventDefault();
    setSetupError('');
    if (setupPassword !== setupConfirm) {
      setSetupError('Passwords do not match.');
      return;
    }
    if (setupPassword.length < 8) {
      setSetupError('Password must be at least 8 characters.');
      return;
    }
    setSetupBusy(true);
    try {
      const { VITE_SUPABASE_URL } = import.meta.env;
      const res = await fetch(`${VITE_SUPABASE_URL}/functions/v1/provision-admin`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: setupEmail, password: setupPassword }),
      });
      const body = await res.json();
      if (!res.ok) {
        setSetupError(body.error || 'Could not create the admin account.');
        return;
      }
      // Auto-fill the sign-in form so the user can log in immediately
      setEmail(setupEmail);
      setPassword(setupPassword);
      setSetupMode(false);
      setSetupEmail('');
      setSetupPassword('');
      setSetupConfirm('');
      setAuthError('Account created. Click "Sign in" to access the dashboard.');
    } catch {
      setSetupError('Network error. Please try again.');
    }
    setSetupBusy(false);
  }

  async function signOut() {
    await supabase.auth.signOut();
    setAuthState('signed-out');
    setSessionEmail('');
    setEmail('');
    setPassword('');
  }

  const [statusBusyId, setStatusBusyId] = useState<string | null>(null);
  const [statusNotice, setStatusNotice] = useState<{ ref: string; text: string } | null>(null);

  async function updateStatus(booking: Booking, status: string) {
    setStatusBusyId(booking.id);
    setStatusNotice(null);
    try {
      const { data: sessionData } = await supabase.auth.getSession();
      const accessToken = sessionData.session?.access_token ?? '';
      const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/update-booking-status`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
          apikey: import.meta.env.VITE_SUPABASE_ANON_KEY,
        },
        body: JSON.stringify({ bookingId: booking.id, status }),
      });
      const body = await res.json();
      if (!res.ok) {
        setDataError(body.error || 'Could not update that booking status.');
        return;
      }
      const updated = { ...booking, status };
      setBookings((current) => current.map((item) => (item.id === booking.id ? updated : item)));
      setSelectedBooking(updated);
      if (status === 'Confirmed') {
        const note = body.customerNotified === 'sent'
          ? `Booking confirmed. WhatsApp confirmation sent to the customer.`
          : body.customerNotified === 'not_configured'
            ? `Booking confirmed. WhatsApp is not configured — customer not notified.`
            : `Booking confirmed, but the WhatsApp notification failed.`;
        setStatusNotice({ ref: booking.booking_reference, text: note });
      } else if (status === 'Cancelled') {
        const note = body.customerNotified === 'sent'
          ? `Booking rejected. WhatsApp rejection notice sent to the customer.`
          : body.customerNotified === 'not_configured'
            ? `Booking rejected. WhatsApp is not configured — customer not notified.`
            : `Booking rejected, but the WhatsApp notification failed.`;
        setStatusNotice({ ref: booking.booking_reference, text: note });
      }
    } catch {
      setDataError('Network error. Could not update the booking status.');
    }
    setStatusBusyId(null);
  }

  const filteredBookings = useMemo(() => bookings.filter((booking) => {
    const matchesStatus = statusFilter === 'All' || booking.status === statusFilter;
    const matchesDate = !dateFilter || booking.pickup_at.slice(0, 10) === dateFilter;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query || [booking.booking_reference, booking.customer_name, booking.customer_phone, booking.destination].some((value) => value.toLowerCase().includes(query));
    return matchesStatus && matchesDate && matchesSearch;
  }), [bookings, search, statusFilter, dateFilter]);

  function exportCsv() {
    const header = ['Booking ID', 'Customer', 'Phone', 'Pickup', 'Destination', 'Pickup time', 'Vehicle', 'Trip type', 'Passengers', 'Status', 'Created'];
    const rows = filteredBookings.map((booking) => [booking.booking_reference, booking.customer_name, booking.customer_phone, booking.pickup_location, booking.destination, booking.pickup_at, booking.vehicle, booking.trip_type, String(booking.passengers ?? ''), booking.status, booking.created_at]);
    const csv = [header, ...rows].map((row) => row.map((value) => `"${value.replace(/"/g, '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'aura-bookings.csv';
    link.click();
    URL.revokeObjectURL(url);
  }

  function formatPhone(raw: string): string {
    const digits = raw.replace(/\D/g, '');
    return digits.length >= 10 ? digits.slice(-10) : digits;
  }

  // Loading state
  if (authState === 'loading') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink-950 px-5 text-white">
        <div className="text-center">
          <ShieldCheck className="mx-auto h-10 w-10 text-champagne-300" />
          <p className="mt-4 text-sm text-white/50">Checking access…</p>
        </div>
      </main>
    );
  }

  // Sign-in screen
  if (authState === 'signed-out') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink-950 px-5 py-12 text-white">
        <div className="w-full max-w-md">
          <form onSubmit={signIn} className="card-luxe p-7 sm:p-9">
            <a href="/#home" className="label-luxe">AURA SIGNATURES</a>
            <ShieldCheck className="mt-8 h-10 w-10 text-champagne-300" />
            <h1 className="mt-5 font-display text-3xl font-semibold">Admin sign-in</h1>
            <p className="mt-2 text-sm leading-relaxed text-white/55">Private access for managing customer bookings and enquiries.</p>
            <div className="mt-7 space-y-4">
              <input className="input-luxe" type="email" placeholder="Admin email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
              <input className="input-luxe" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="current-password" />
            </div>
            {authError && <p className="mt-4 text-sm leading-relaxed text-red-300">{authError}</p>}
            <button className="btn-gold mt-6 w-full" disabled={authBusy}>{authBusy ? 'Please wait…' : 'Sign in'}</button>
          </form>

          {!setupMode ? (
            <button type="button" onClick={() => { setSetupMode(true); setSetupError(''); setAuthError(''); }} className="mx-auto mt-4 flex items-center gap-2 text-sm text-white/45 transition-colors hover:text-champagne-200">
              <ShieldPlus className="h-4 w-4" /> First-time setup? Create admin account
            </button>
          ) : (
            <form onSubmit={createFirstAdmin} className="card-luxe mt-4 p-7 sm:p-9">
              <ShieldPlus className="h-8 w-8 text-champagne-300" />
              <h2 className="mt-4 font-display text-2xl font-semibold">Create first admin</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/55">This creates the primary admin account. It can only be used once — after this, additional admins must be added from the Supabase dashboard.</p>
              <div className="mt-6 space-y-4">
                <input className="input-luxe" type="email" placeholder="Your email address" value={setupEmail} onChange={(e) => setSetupEmail(e.target.value)} required autoComplete="email" />
                <input className="input-luxe" type="password" placeholder="Choose a password (min 8 characters)" value={setupPassword} onChange={(e) => setSetupPassword(e.target.value)} required minLength={8} autoComplete="new-password" />
                <input className="input-luxe" type="password" placeholder="Confirm password" value={setupConfirm} onChange={(e) => setSetupConfirm(e.target.value)} required minLength={8} autoComplete="new-password" />
              </div>
              {setupError && <p className="mt-4 text-sm leading-relaxed text-red-300">{setupError}</p>}
              <div className="mt-6 flex gap-3">
                <button type="submit" className="btn-gold flex-1" disabled={setupBusy}>{setupBusy ? 'Creating…' : 'Create admin account'}</button>
                <button type="button" onClick={() => { setSetupMode(false); setSetupError(''); }} className="btn-ghost">Cancel</button>
              </div>
            </form>
          )}
        </div>
      </main>
    );
  }

  // Non-admin authenticated user
  if (authState === 'denied') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-ink-950 px-5 py-12 text-white">
        <div className="card-luxe w-full max-w-md p-7 text-center sm:p-9">
          <ShieldAlert className="mx-auto h-10 w-10 text-red-400" />
          <h1 className="mt-5 font-display text-3xl font-semibold">Access denied</h1>
          <p className="mt-3 text-sm leading-relaxed text-white/55">You are signed in as {sessionEmail}, but this account does not have admin privileges. Contact the site owner if you believe this is an error.</p>
          <button onClick={() => void signOut()} className="btn-ghost mt-6 w-full"><LogOut className="h-4 w-4" /> Sign out</button>
        </div>
      </main>
    );
  }

  const newCount = bookings.filter((item) => item.status === 'New').length;
  const pendingCount = bookings.filter((item) => item.status === 'Pending').length;
  const confirmedCount = bookings.filter((item) => item.status === 'Confirmed').length;

  return (
    <main className="min-h-screen bg-ink-950 px-4 py-6 text-white sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
          <div>
            <a href="/#home" className="label-luxe">AURA SIGNATURES</a>
            <h1 className="mt-2 font-display text-3xl font-semibold">Booking desk</h1>
            <p className="mt-1 text-sm text-white/50">Signed in as {sessionEmail}</p>
          </div>
          <button type="button" onClick={() => void signOut()} className="btn-ghost"><LogOut className="h-4 w-4" /> Sign out</button>
        </header>

        <div className="mt-8 grid gap-4 sm:grid-cols-4">
          {[['Total bookings', bookings.length], ['New enquiries', enquiries.length], ['Pending', pendingCount], ['Confirmed', confirmedCount]].map(([label, value]) => (
            <div key={String(label)} className="card-luxe p-5">
              <p className="label-luxe">{label}</p>
              <p className="mt-3 font-display text-3xl text-champagne-200">{value}</p>
              {label === 'Total bookings' && <p className="mt-1 text-xs text-white/45">{newCount} new</p>}
            </div>
          ))}
        </div>

        <section className="mt-8 card-luxe p-4 sm:p-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <h2 className="font-display text-2xl font-semibold">Bookings</h2>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <label className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-white/35" />
                <input className="input-luxe pl-9" placeholder="Search name, phone or ID" value={search} onChange={(e) => setSearch(e.target.value)} />
              </label>
              <label className="relative">
                <Calendar className="absolute left-3 top-3 h-4 w-4 text-white/35" />
                <input type="date" className="input-luxe pl-9 [color-scheme:dark]" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
                {dateFilter && <button type="button" onClick={() => setDateFilter('')} className="absolute right-2 top-2.5 text-white/40 hover:text-white"><X className="h-4 w-4" /></button>}
              </label>
              <select className="input-luxe sm:w-40" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
                <option>All</option>
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
              <button type="button" onClick={exportCsv} className="btn-ghost"><Download className="h-4 w-4" /> CSV</button>
              <button type="button" onClick={() => void loadData()} className="btn-ghost" aria-label="Refresh"><RefreshCw className="h-4 w-4" /></button>
            </div>
          </div>
          {dataError && <p className="mt-4 text-sm text-red-300">{dataError}</p>}
          {loading ? (
            <p className="py-12 text-center text-sm text-white/50">Loading bookings…</p>
          ) : filteredBookings.length === 0 ? (
            <p className="py-12 text-center text-sm text-white/50">No bookings match these filters.</p>
          ) : (
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="border-b border-white/10 text-xs uppercase tracking-wider text-white/40">
                  <tr>
                    <th className="px-3 py-3">Booking</th>
                    <th className="px-3 py-3">Customer</th>
                    <th className="px-3 py-3">Journey</th>
                    <th className="px-3 py-3">Pickup date</th>
                    <th className="px-3 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id} className="cursor-pointer border-b border-white/[0.06] transition-colors hover:bg-white/[0.03]" onClick={() => setSelectedBooking(booking)}>
                      <td className="px-3 py-4 font-medium text-champagne-200">{booking.booking_reference}</td>
                      <td className="px-3 py-4">
                        <p>{booking.customer_name}</p>
                        <p className="text-xs text-white/45">{booking.customer_phone}</p>
                      </td>
                      <td className="px-3 py-4">
                        <p>{booking.pickup_location} → {booking.destination}</p>
                        <p className="text-xs text-white/45">{booking.trip_type}</p>
                      </td>
                      <td className="px-3 py-4 text-white/65">{formatDisplayDate(booking.pickup_at.slice(0, 10))} {formatTime(booking.pickup_at.slice(11, 16))}</td>
                      <td className="px-3 py-4"><span className="rounded-full border border-champagne-400/20 px-2.5 py-1 text-xs text-champagne-200">{booking.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="mt-8 card-luxe p-4 sm:p-6">
          <h2 className="font-display text-2xl font-semibold">General enquiries</h2>
          {enquiries.length === 0 ? (
            <p className="py-8 text-sm text-white/50">No general enquiries yet.</p>
          ) : (
            <div className="mt-4 space-y-3">
              {enquiries.map((enquiry) => (
                <div key={enquiry.id} className="rounded-xl border border-white/[0.08] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-medium">{enquiry.customer_name} <span className="text-xs text-champagne-200">{enquiry.enquiry_type}</span></p>
                      <p className="text-xs text-white/45">{enquiry.customer_phone}</p>
                    </div>
                    <div className="flex gap-2">
                      <a href={`tel:${enquiry.customer_phone}`} className="btn-ghost px-3 py-2 text-xs"><Phone className="h-3.5 w-3.5" /> Call</a>
                      <a href={`https://wa.me/91${formatPhone(enquiry.customer_phone)}`} target="_blank" rel="noopener noreferrer" className="btn-ghost px-3 py-2 text-xs"><MessageCircle className="h-3.5 w-3.5" /> WhatsApp</a>
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-white/60">{Object.values(enquiry.details).join(' · ')}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {selectedBooking && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center" onClick={() => setSelectedBooking(null)}>
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-champagne-400/20 bg-ink-900 p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="label-luxe">{selectedBooking.booking_reference}</p>
                <h2 className="mt-2 font-display text-2xl font-semibold">{selectedBooking.customer_name}</h2>
              </div>
              <button type="button" onClick={() => setSelectedBooking(null)} className="text-white/50 hover:text-white"><X className="h-5 w-5" /></button>
            </div>
            <div className="mt-6 grid gap-3 text-sm text-white/70">
              <p><strong className="text-white">Phone:</strong> {selectedBooking.customer_phone}</p>
              <p><strong className="text-white">Journey:</strong> {selectedBooking.pickup_location} → {selectedBooking.destination}</p>
              <p><strong className="text-white">Pickup:</strong> {formatDisplayDate(selectedBooking.pickup_at.slice(0, 10))} {formatTime(selectedBooking.pickup_at.slice(11, 16))}</p>
              {selectedBooking.return_date && <p><strong className="text-white">Return:</strong> {formatDisplayDate(selectedBooking.return_date)}</p>}
              <p><strong className="text-white">Vehicle:</strong> {selectedBooking.vehicle}</p>
              <p><strong className="text-white">Trip:</strong> {selectedBooking.trip_type} · {selectedBooking.passengers ?? 'No'} passengers</p>
              <p><strong className="text-white">Requirements:</strong> {selectedBooking.special_requirements || 'None'}</p>
              <p><strong className="text-white">Submitted:</strong> {formatDisplayDate(selectedBooking.created_at.slice(0, 10))}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`tel:${selectedBooking.customer_phone}`} className="btn-ghost"><Phone className="h-4 w-4" /> Call customer</a>
              <a href={`https://wa.me/91${formatPhone(selectedBooking.customer_phone)}`} target="_blank" rel="noopener noreferrer" className="btn-ghost"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
            </div>
            <div className="mt-7">
              <p className="label-luxe mb-3">Update status</p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => void updateStatus(selectedBooking, 'Pending')}
                  disabled={statusBusyId === selectedBooking.id || selectedBooking.status === 'Pending'}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white/80 transition-colors hover:border-champagne-400/40 hover:text-champagne-200 disabled:opacity-40"
                >
                  {statusBusyId === selectedBooking.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Clock className="h-4 w-4" />}
                  Mark Pending
                </button>
                <button
                  type="button"
                  onClick={() => void updateStatus(selectedBooking, 'Confirmed')}
                  disabled={statusBusyId === selectedBooking.id || selectedBooking.status === 'Confirmed'}
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2.5 text-sm text-emerald-200 transition-colors hover:border-emerald-400/50 hover:bg-emerald-400/15 disabled:opacity-40"
                >
                  {statusBusyId === selectedBooking.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => void updateStatus(selectedBooking, 'Cancelled')}
                  disabled={statusBusyId === selectedBooking.id || selectedBooking.status === 'Cancelled'}
                  className="inline-flex items-center gap-2 rounded-full border border-red-400/30 bg-red-400/10 px-4 py-2.5 text-sm text-red-200 transition-colors hover:border-red-400/50 hover:bg-red-400/15 disabled:opacity-40"
                >
                  {statusBusyId === selectedBooking.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => void updateStatus(selectedBooking, 'Completed')}
                  disabled={statusBusyId === selectedBooking.id || selectedBooking.status === 'Completed'}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm text-white/80 transition-colors hover:border-champagne-400/40 hover:text-champagne-200 disabled:opacity-40"
                >
                  {statusBusyId === selectedBooking.id ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                  Mark Completed
                </button>
              </div>
              {statusNotice && statusNotice.ref === selectedBooking.booking_reference && (
                <p className="mt-4 rounded-lg border border-champagne-400/20 bg-champagne-400/[0.06] px-4 py-3 text-sm text-champagne-100">
                  {statusNotice.text}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { Modal } from './Modal';
import { TripEnquiryForm } from './TripEnquiryForm';
import { HotelEnquiryForm } from './HotelEnquiryForm';
import { PackageEnquiryForm } from './PackageEnquiryForm';
import type { EnquiryContext } from '@/config/site';

type ModalState =
  | { kind: 'trip'; open: true; title: string; subtitle?: string; ctx: EnquiryContext }
  | { kind: 'hotel'; open: true; title: string; subtitle?: string; ctx: { hotelDestination?: string } }
  | { kind: 'package'; open: true; title: string; subtitle?: string; ctx: { package?: string } }
  | { open: false };

type Ctx = {
  openTripEnquiry: (ctx?: EnquiryContext) => void;
  openHotelEnquiry: (destination?: string) => void;
  openPackageEnquiry: (pkg?: string) => void;
};

const EnquiryModalContext = createContext<Ctx | null>(null);

export function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ModalState>({ open: false });

  const value = useMemo<Ctx>(
    () => ({
      openTripEnquiry: (ctx) =>
        setState({
          kind: 'trip',
          open: true,
          title: ctx?.vehicle ? 'Book This Car' : 'Plan Your Trip',
          subtitle: 'Tell us your journey details and our team will confirm availability.',
          ctx: ctx ?? {},
        }),
      openHotelEnquiry: (destination) =>
        setState({
          kind: 'hotel',
          open: true,
          title: 'Hotel Booking Enquiry',
          subtitle: 'Share your stay preferences and we will confirm availability and pricing.',
          ctx: { hotelDestination: destination },
        }),
      openPackageEnquiry: (pkg) =>
        setState({
          kind: 'package',
          open: true,
          title: 'Tour Package Enquiry',
          subtitle: 'Tell us your travel dates and we will design your itinerary.',
          ctx: { package: pkg },
        }),
    }),
    [],
  );

  const close = () => setState({ open: false });

  return (
    <EnquiryModalContext.Provider value={value}>
      {children}
      <Modal
        open={state.open}
        onClose={close}
        title={state.open ? state.title : ''}
        subtitle={state.open ? state.subtitle : undefined}
      >
        {state.open && state.kind === 'trip' && (
          <TripEnquiryForm context={state.ctx} onSuccess={() => setTimeout(close, 3500)} />
        )}
        {state.open && state.kind === 'hotel' && (
          <HotelEnquiryForm
            presetDestination={state.ctx.hotelDestination}
            onSuccess={() => setTimeout(close, 3500)}
          />
        )}
        {state.open && state.kind === 'package' && (
          <PackageEnquiryForm
            presetPackage={state.ctx.package}
            onSuccess={() => setTimeout(close, 3500)}
          />
        )}
      </Modal>
    </EnquiryModalContext.Provider>
  );
}

export function useEnquiry() {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) throw new Error('useEnquiry must be used within EnquiryModalProvider');
  return ctx;
}

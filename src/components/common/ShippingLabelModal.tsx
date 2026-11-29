import React from 'react';
import { X, Printer, ShieldCheck, Tag } from 'lucide-react';
import { Order } from '../../types';

interface ShippingLabelModalProps {
  isOpen: boolean;
  onClose: () => void;
  order: Order;
}

export const ShippingLabelModal: React.FC<ShippingLabelModalProps> = ({ isOpen, onClose, order }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const isCOD = order.paymentMethod !== 'card';

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 3600,
        backgroundColor: 'rgba(18, 18, 18, 0.78)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem'
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '520px',
          backgroundColor: '#FFFFFF',
          borderRadius: '12px',
          overflow: 'hidden',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
          border: '1px solid #D4AF37'
        }}
        onClick={(e) => e.stopPropagation()}
        className="animate-fade-in"
      >
        {/* Actions bar */}
        <div style={{ padding: '0.9rem 1.25rem', backgroundColor: '#FAF7F2', borderBottom: '1px solid #E8E3D9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Tag size={16} color="#AA820A" />
            <span style={{ fontSize: '0.8rem', color: '#AA820A', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
              Courier Parcel Shipping Label (A6 Sticker)
            </span>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <button
              onClick={handlePrint}
              style={{
                padding: '0.4rem 0.85rem',
                backgroundColor: '#121212',
                color: '#D4AF37',
                borderRadius: '4px',
                fontSize: '0.8rem',
                fontWeight: 600,
                border: 'none',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
              title="Print Shipping Label Sticker"
            >
              <Printer size={14} />
              <span>Print Sticker Label</span>
            </button>
            <button onClick={onClose} style={{ border: 'none', background: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
              <X size={20} color="#121212" />
            </button>
          </div>
        </div>

        {/* Printable Label Sticker Sheet */}
        <div style={{ padding: '1.5rem', backgroundColor: '#F8F6F0' }}>
          <div
            id="printable-shipping-label"
            style={{
              backgroundColor: '#FFFFFF',
              border: '2px dashed #121212',
              borderRadius: '8px',
              padding: '1.5rem',
              color: '#121212',
              fontFamily: "'Inter', sans-serif"
            }}
          >
            {/* Sender / Brand Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '2px solid #121212', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
              <div>
                <h2 style={{ fontFamily: "'Cinzel', serif", fontSize: '1.6rem', margin: 0, letterSpacing: '0.15em', fontWeight: 800 }}>
                  LOVINA
                </h2>
                <span style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#666', display: 'block' }}>
                  Luxury Imitation Jewellery & Accessories
                </span>
              </div>
              <div style={{ textAlign: 'right', fontSize: '0.75rem' }}>
                <strong style={{ display: 'block' }}>EXPRESS COURIER</strong>
                <span style={{ color: '#555' }}>Hotline: 071 287 5731</span>
              </div>
            </div>

            {/* Tracking ID & Barcode Visual */}
            <div style={{ backgroundColor: '#FAF7F2', border: '1px solid #D5CEC2', borderRadius: '6px', padding: '0.65rem 1rem', marginBottom: '1rem', textAlign: 'center' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: '#888', letterSpacing: '0.15em', display: 'block' }}>
                Courier Tracking ID / Waybill Reference
              </span>
              <strong style={{ fontSize: '1.25rem', letterSpacing: '0.1em', color: '#121212', display: 'block', margin: '0.2rem 0' }}>
                {order.trackingNumber || `TRK-SL-${order.orderNumber}`}
              </strong>
              {/* Simulated barcode bars */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '3px', height: '28px', marginTop: '4px' }}>
                {[3, 1, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 2, 4, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3].map((w, i) => (
                  <div key={i} style={{ width: `${w}px`, height: '100%', backgroundColor: '#121212' }} />
                ))}
              </div>
              <span style={{ fontSize: '0.65rem', color: '#666', display: 'block', marginTop: '2px' }}>
                Order Ref: #{order.orderNumber} • Date: {order.date}
              </span>
            </div>

            {/* Recipient Details (Crucial for Courier Delivery) */}
            <div style={{ border: '2px solid #121212', borderRadius: '6px', padding: '0.85rem', marginBottom: '1rem', backgroundColor: '#FFFFFF' }}>
              <span style={{ fontSize: '0.68rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em', backgroundColor: '#121212', color: '#FFFFFF', padding: '2px 6px', borderRadius: '3px', display: 'inline-block', marginBottom: '0.4rem' }}>
                DELIVER TO (RECIPIENT)
              </span>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: '#000000', marginBottom: '0.3rem' }}>
                {order.shippingAddress.fullName}
              </div>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#121212', marginBottom: '0.3rem' }}>
                📞 Phone: {order.shippingAddress.phone}
              </div>
              <div style={{ fontSize: '0.9rem', color: '#222222', lineHeight: 1.4 }}>
                📍 {order.shippingAddress.street}, <strong>{order.shippingAddress.city}</strong>
              </div>
            </div>

            {/* COD Amount Box (High contrast for Courier driver) */}
            <div
              style={{
                backgroundColor: isCOD ? '#FFF8E1' : '#E8F5E9',
                border: `2px solid ${isCOD ? '#D4AF37' : '#2B7A4B'}`,
                borderRadius: '6px',
                padding: '0.75rem',
                textAlign: 'center',
                marginBottom: '0.85rem'
              }}
            >
              <span style={{ fontSize: '0.72rem', fontWeight: 800, textTransform: 'uppercase', color: isCOD ? '#AA820A' : '#2B7A4B', letterSpacing: '0.1em', display: 'block' }}>
                {isCOD ? 'CASH ON DELIVERY (COD) - COLLECT FROM CUSTOMER' : 'PAYMENT COMPLETED (ONLINE BANK TRANSFER)'}
              </span>
              <div style={{ fontSize: '1.5rem', fontWeight: 900, color: isCOD ? '#AA820A' : '#2B7A4B', marginTop: '0.2rem' }}>
                {isCOD ? `LKR ${order.totalAmountLKR.toLocaleString()}` : 'DO NOT COLLECT CASH (PAID)'}
              </div>
            </div>

            {/* Package Contents & Handling Warning */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.7rem', color: '#555', borderTop: '1px solid #E8E3D9', paddingTop: '0.65rem' }}>
              <div>
                <span>Items: </span>
                <strong>
                  {order.items && order.items.length > 0
                    ? order.items.map((it) => `${it.quantity}x ${it.productName}`).join(', ')
                    : 'Luxury Jewellery Item'}
                </strong>
              </div>
              <div style={{ fontWeight: 800, color: '#D32F2F', display: 'flex', alignItems: 'center', gap: '3px' }}>
                <span>⚠️ FRAGILE / HANDLE WITH CARE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Alert, Platform } from 'react-native';

import { COMPANY } from '@/constants/company';
import type { CartLine } from '@/contexts/cart-context';
import type { UserProfile } from '@/contexts/profile-context';

export const escapeHtml = (text: string): string => {
  if (!text) return '';
  const map: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return text.replace(/[&<>"']/g, (m) => map[m] ?? m);
};

export const generateReference = (prefix: string = 'QG'): string => {
  const d = new Date();
  return `${prefix}-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(d.getTime()).slice(-4)}`;
};

function linesToHtml(lines: CartLine[]): string {
  if (!lines.length) {
    return '<tr><td colspan="2">No line items</td></tr>';
  }
  return lines
    .map((l) => {
      const kind = l.kind === 'vehicle' ? 'Vehicle' : 'Service';
      return `<tr><td>${escapeHtml(kind)}</td><td>${escapeHtml(l.label)}</td></tr>`;
    })
    .join('');
}

function generateHtmlTemplate(
  profile: UserProfile,
  lines: CartLine[],
  formattedDate: string,
  reference: string,
  orderNotes: string,
): string {
  const vehicles = lines.filter((l) => l.kind === 'vehicle').map((l) => escapeHtml(l.label));
  const serv = lines.filter((l) => l.kind === 'service').map((l) => escapeHtml(l.label));
  const vehiclesList = vehicles.length ? vehicles.join(', ') : 'None';
  const servicesList = serv.length ? serv.join(', ') : 'None';

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Order summary — ${escapeHtml(COMPANY.displayName)}</title>
        <style>
          * { margin: 0; padding: 0; box-sizing: border-box; }
          @page { margin: 15mm; size: A4; }
          body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
            padding: 0;
            color: #1b1b1f;
            background: #ffffff;
            line-height: 1.5;
            font-size: 11px;
          }
          .header { margin-bottom: 20px; }
          .header-top {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            gap: 15px;
            padding-bottom: 12px;
            border-bottom: 2px solid #6b4f1d;
            margin-bottom: 12px;
          }
          .header-brand h1 {
            font-size: 22px;
            color: #4a3728;
            margin-bottom: 4px;
            font-weight: 700;
          }
          .header-brand p {
            color: #8b7355;
            font-size: 9px;
            font-weight: 600;
            letter-spacing: 0.5px;
            text-transform: uppercase;
          }
          .header-meta {
            min-width: 180px;
            background: #faf6ef;
            border: 1px solid #e8dcc8;
            border-radius: 6px;
            padding: 10px 12px;
          }
          .meta-row {
            display: flex;
            justify-content: space-between;
            gap: 10px;
            margin-bottom: 6px;
          }
          .meta-row:last-child { margin-bottom: 0; }
          .meta-label {
            font-size: 8px;
            font-weight: 600;
            color: #5c4a3a;
            text-transform: uppercase;
          }
          .meta-value {
            font-size: 10px;
            font-weight: 700;
            color: #4a3728;
            text-align: right;
          }
          .welcome {
            background: #fffef8;
            border-left: 4px solid #c9a227;
            padding: 14px 16px;
            margin-bottom: 16px;
            border-radius: 0 8px 8px 0;
          }
          .welcome h2 { font-size: 14px; color: #4a3728; margin-bottom: 8px; }
          .welcome p { color: #444; font-size: 10px; line-height: 1.55; }
          .card {
            border: 1px solid #e0e0e0;
            border-radius: 8px;
            padding: 16px;
            margin-bottom: 16px;
            background: #fafafa;
            page-break-inside: avoid;
          }
          .card h2 {
            font-size: 14px;
            color: #6b4f1d;
            margin-bottom: 12px;
            font-weight: 600;
            border-bottom: 1px solid #e0e0e0;
            padding-bottom: 8px;
          }
          .info-table { width: 100%; border-collapse: collapse; }
          .info-table tr { border-bottom: 1px solid #f0f0f0; }
          .info-table tr:last-child { border-bottom: none; }
          .info-table td {
            padding: 8px 0;
            vertical-align: top;
          }
          .info-table td:first-child {
            width: 35%;
            font-weight: 600;
            color: #333;
            font-size: 9px;
            text-transform: uppercase;
          }
          .info-table td:last-child {
            color: #1b1b1f;
            font-size: 11px;
            word-wrap: break-word;
          }
          .thankyou {
            text-align: center;
            padding: 16px;
            background: linear-gradient(180deg, #faf6ef 0%, #fff 100%);
            border-radius: 8px;
            border: 1px solid #e8dcc8;
            margin-top: 8px;
          }
          .thankyou p { color: #4a3728; font-size: 11px; font-weight: 500; }
          .footer {
            margin-top: 20px;
            padding-top: 12px;
            border-top: 1px solid #e0e0e0;
            text-align: center;
            color: #666;
            font-size: 9px;
          }
          .notes {
            background: #fff9e6;
            border-left: 3px solid #c9a227;
            padding: 12px;
            margin-top: 12px;
            font-size: 10px;
            line-height: 1.5;
            color: #333;
          }
        </style>
      </head>
      <body>
        <div class="header">
          <div class="header-top">
            <div class="header-brand">
              <h1>${escapeHtml(COMPANY.displayName)}</h1>
              <p>${escapeHtml(COMPANY.legalName)}</p>
            </div>
            <div class="header-meta">
              <div class="meta-row">
                <span class="meta-label">Reference</span>
                <span class="meta-value">${escapeHtml(reference)}</span>
              </div>
              <div class="meta-row">
                <span class="meta-label">Prepared on</span>
                <span class="meta-value">${formattedDate}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="welcome">
          <h2>Welcome</h2>
          <p>${escapeHtml(COMPANY.welcome)}</p>
        </div>

        <div class="card">
          <h2>Company information</h2>
          <table class="info-table">
            <tr><td>Legal name</td><td>${escapeHtml(COMPANY.legalName)}</td></tr>
            <tr><td>Email</td><td>${escapeHtml(COMPANY.email)}</td></tr>
            <tr><td>Phone</td><td>${escapeHtml(COMPANY.phone)}</td></tr>
            <tr><td>Hours</td><td>${escapeHtml(COMPANY.hours)}</td></tr>
          </table>
        </div>

        <div class="card">
          <h2>Order summary</h2>
          <table class="info-table">
            <tr><td>Type</td><td>Item</td></tr>
            ${linesToHtml(lines)}
          </table>
          <p style="margin-top:10px;font-size:10px;color:#555;">Vehicles: ${vehiclesList} · Services: ${servicesList}</p>
          ${
            orderNotes.trim()
              ? `<div class="notes"><strong>Your notes</strong><br/>${escapeHtml(orderNotes).replace(/\n/g, '<br/>')}</div>`
              : ''
          }
        </div>

        <div class="card">
          <h2>Your profile</h2>
          <table class="info-table">
            <tr><td>Display</td><td>${escapeHtml(profile.avatarEmoji)} ${escapeHtml(profile.fullName)}</td></tr>
            <tr><td>Email</td><td>${escapeHtml(profile.email)}</td></tr>
            <tr><td>Phone</td><td>${escapeHtml(profile.phone)}</td></tr>
            <tr><td>City / region</td><td>${escapeHtml(profile.city || '—')}</td></tr>
            <tr><td>Notes</td><td>${escapeHtml(profile.notes || '—')}</td></tr>
          </table>
        </div>

        <div class="thankyou">
          <p>${escapeHtml(COMPANY.thankYou)}</p>
        </div>

        <div class="footer">
          <p>${escapeHtml(COMPANY.displayName)} · ${escapeHtml(COMPANY.legalName)} · Private document</p>
        </div>
      </body>
    </html>
  `;
}

export type GenerateOrderPdfParams = {
  profile: UserProfile;
  lines: CartLine[];
  reference: string;
  orderNotes?: string;
};

export async function generateAndShareOrderPdf(
  params: GenerateOrderPdfParams,
): Promise<{ uri: string }> {
  const { profile, lines, reference } = params;
  if (!reference.trim()) {
    throw new Error('Invalid order reference.');
  }
  if (!lines.length) {
    throw new Error('Order must contain at least one item.');
  }
  if (!profile.fullName.trim() || !profile.email.trim() || !profile.phone.trim()) {
    throw new Error('Please complete your profile before generating PDF.');
  }

  const generatedAt = new Date();
  const formattedDate = escapeHtml(
    generatedAt.toLocaleString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  );

  const html = generateHtmlTemplate(profile, lines, formattedDate, reference, params.orderNotes ?? '');

  const printOptions = {
    html,
    width: 595,
    height: 842,
    ...(Platform.OS === 'web' ? { base64: true } : {}),
  } as Print.PrintOptions;

  const result = await Print.printToFileAsync(printOptions);

  if (Platform.OS === 'web') {
    if (result.base64 && typeof document !== 'undefined') {
      const link = document.createElement('a');
      link.href = `data:application/pdf;base64,${result.base64}`;
      const safeReference = reference.replace(/[^a-zA-Z0-9-_]/g, '_');
      link.download = `QueensGarage_Order_${safeReference}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      throw new Error('Unable to download PDF in this browser.');
    }
  } else {
    const sharingAvailable = await Sharing.isAvailableAsync();
    if (sharingAvailable) {
      await Sharing.shareAsync(result.uri, {
        mimeType: 'application/pdf',
        dialogTitle: 'Save or share your order PDF',
        UTI: 'com.adobe.pdf',
      });
    } else {
      Alert.alert('PDF created', 'Sharing is not available on this device.');
    }
  }

  return { uri: result.uri };
}

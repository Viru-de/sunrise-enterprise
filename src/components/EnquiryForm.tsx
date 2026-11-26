import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/catalog';
import { COMPANY_INFO } from '../data/company';

interface EnquiryFormProps {
  defaultProduct?: string;
  sourcePage?: string;
  compact?: boolean;
}

interface FieldErrors {
  name?: string;
  phone?: string;
  email?: string;
  productRequirement?: string;
  message?: string;
}

export function EnquiryForm({ defaultProduct = '', sourcePage = 'website', compact = false }: EnquiryFormProps) {
  const [name, setName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [productRequirement, setProductRequirement] = useState(defaultProduct);
  const [quantityOrSpec, setQuantityOrSpec] = useState('');
  const [deliveryArea, setDeliveryArea] = useState('');
  const [message, setMessage] = useState('');

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverMessage, setServerMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  useEffect(() => {
    if (defaultProduct) {
      setProductRequirement(defaultProduct);
    }
  }, [defaultProduct]);

  function validateClient(): boolean {
    const next: FieldErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    const digits = phone.replace(/[^\d+]/g, '');
    if (digits.length < 7) next.phone = 'Please enter a valid phone number.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (productRequirement.trim().length < 2) next.productRequirement = 'Please select or enter your product requirement.';
    if (message.trim().length < 5) next.message = 'Please describe your tool specification or enquiry.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validateClient()) return;

    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          companyName: companyName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          productRequirement: productRequirement.trim(),
          quantityOrSpec: quantityOrSpec.trim(),
          deliveryArea: deliveryArea.trim(),
          message: message.trim(),
          sourcePage,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok || !data?.ok) {
        if (data?.errors) {
          setErrors(data.errors);
        }
        setStatus('error');
        setServerMessage(
          data?.message ||
            'Could not submit your enquiry right now. Please call +(91)-9916032463 or email contact@sunriseenterprise.net.'
        );
        return;
      }

      setStatus('success');
      setReferenceId(data.referenceId || '');
      setServerMessage(data.message || 'Your enquiry has been recorded.');
      setName('');
      setCompanyName('');
      setPhone('');
      setEmail('');
      setQuantityOrSpec('');
      setDeliveryArea('');
      setMessage('');
      setErrors({});
    } catch {
      setStatus('error');
      setServerMessage(
        'Network error while connecting to the enquiry server. Please call +(91)-9916032463 or email contact@sunriseenterprise.net.'
      );
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-[#231F20]">Enquiry Recorded</h3>
            <p className="text-sm text-[#4A5565] leading-relaxed">{serverMessage}</p>
            {referenceId && (
              <p className="text-xs font-mono tabular-nums text-[#4A5565] pt-1">
                Reference ID: <span className="font-semibold text-[#231F20]">{referenceId}</span>
              </p>
            )}
          </div>
        </div>
        <div className="pt-2 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setStatus('idle');
              setReferenceId('');
            }}
            className="btn-brand-secondary px-4 py-2 text-sm cursor-pointer"
          >
            Send Another Enquiry
          </button>
          <a
            href={COMPANY_INFO.phones[0].href}
            className="text-sm font-semibold text-[#0065B3] hover:text-[#004E8C]"
          >
            Urgent requirement? Call {COMPANY_INFO.phones[0].display}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {status === 'error' && serverMessage && (
        <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm text-red-800">{serverMessage}</p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enquiry-name" className="block text-sm font-medium text-[#231F20] mb-1.5">
            Full Name <span className="text-[#F15A23]">*</span>
          </label>
          <input
            id="enquiry-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#231F20] placeholder:text-[#647080] transition-colors ${
              errors.name ? 'border-red-400' : 'border-[#DCE5EF] focus:border-[#0065B3]'
            }`}
            required
          />
          {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-company" className="block text-sm font-medium text-[#231F20] mb-1.5">
            Company / Organization
          </label>
          <input
            id="enquiry-company"
            type="text"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            placeholder="Company or workshop name"
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE5EF] focus:border-[#0065B3] rounded-lg text-[#231F20] placeholder:text-[#647080] transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="enquiry-phone" className="block text-sm font-medium text-[#231F20] mb-1.5">
            Phone Number <span className="text-[#F15A23]">*</span>
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#231F20] placeholder:text-[#647080] transition-colors ${
              errors.phone ? 'border-red-400' : 'border-[#DCE5EF] focus:border-[#0065B3]'
            }`}
            required
          />
          {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="enquiry-email" className="block text-sm font-medium text-[#231F20] mb-1.5">
            Work Email <span className="text-[#F15A23]">*</span>
          </label>
          <input
            id="enquiry-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="procurement@company.com"
            className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#231F20] placeholder:text-[#647080] transition-colors ${
              errors.email ? 'border-red-400' : 'border-[#DCE5EF] focus:border-[#0065B3]'
            }`}
            required
          />
          {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="enquiry-product" className="block text-sm font-medium text-[#231F20] mb-1.5">
          Product Requirement <span className="text-[#F15A23]">*</span>
        </label>
        <input
          id="enquiry-product"
          list="sunrise-product-categories"
          type="text"
          value={productRequirement}
          onChange={(e) => setProductRequirement(e.target.value)}
          placeholder="e.g., Outside Micrometer 0-25mm, Solid Carbide Endmills, Thread Plug Gauge"
          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#231F20] placeholder:text-[#647080] transition-colors ${
            errors.productRequirement ? 'border-red-400' : 'border-[#DCE5EF] focus:border-[#0065B3]'
          }`}
          required
        />
        <datalist id="sunrise-product-categories">
          {PRODUCT_CATEGORIES.map((c) => (
            <option key={c.slug} value={c.name} />
          ))}
        </datalist>
        {errors.productRequirement && <p className="mt-1 text-xs text-red-700">{errors.productRequirement}</p>}
      </div>

      {!compact && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="enquiry-spec" className="block text-sm font-medium text-[#231F20] mb-1.5">
              Quantity / Tolerance / Brand Preference
            </label>
            <input
              id="enquiry-spec"
              type="text"
              value={quantityOrSpec}
              onChange={(e) => setQuantityOrSpec(e.target.value)}
              placeholder="e.g., 10 Nos, M12 x 1.5 6H, Yamayo / Kristeel"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE5EF] focus:border-[#0065B3] rounded-lg text-[#231F20] placeholder:text-[#647080] transition-colors"
            />
          </div>

          <div>
            <label htmlFor="enquiry-area" className="block text-sm font-medium text-[#231F20] mb-1.5">
              Delivery Location (Bengaluru / India)
            </label>
            <input
              id="enquiry-area"
              type="text"
              value={deliveryArea}
              onChange={(e) => setDeliveryArea(e.target.value)}
              placeholder="e.g., Peenya Industrial Area, Bommasandra, Electronic City"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#DCE5EF] focus:border-[#0065B3] rounded-lg text-[#231F20] placeholder:text-[#647080] transition-colors"
            />
          </div>
        </div>
      )}

      <div>
        <label htmlFor="enquiry-message" className="block text-sm font-medium text-[#231F20] mb-1.5">
          Requirement Details <span className="text-[#F15A23]">*</span>
        </label>
        <textarea
          id="enquiry-message"
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share part sizes, measurement range, material being machined, or delivery timeline..."
          className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-lg text-[#231F20] placeholder:text-[#647080] transition-colors ${
            errors.message ? 'border-red-400' : 'border-[#DCE5EF] focus:border-[#0065B3]'
          }`}
          required
        />
        {errors.message && <p className="mt-1 text-xs text-red-700">{errors.message}</p>}
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="btn-brand-primary px-6 py-3 text-sm disabled:opacity-60 cursor-pointer whitespace-nowrap"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" aria-hidden="true" />
              <span>Submit Quotation Request</span>
            </>
          )}
        </button>
        <p className="text-xs text-[#4A5565]">
          Direct sales desk:{' '}
          <a href={COMPANY_INFO.phones[0].href} className="font-semibold text-[#0065B3] hover:text-[#004E8C] tabular-nums">
            {COMPANY_INFO.phones[0].display}
          </a>
        </p>
      </div>
    </form>
  );
}

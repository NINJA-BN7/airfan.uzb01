import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  CreditCard,
  Loader2,
  ShieldCheck,
  Truck,
  User,
} from 'lucide-react';
import { toast } from 'sonner';
import { PageHero } from '@/components/shared/PageHero';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Textarea } from '@/components/ui/textarea';
import { useCart } from '@/context/CartContext';
import { useSiteI18n } from '@/hooks/useSiteI18n';
import { DELIVERY_OPTIONS, PAYMENT_OPTIONS, UZBEKISTAN_REGIONS } from '@/lib/constants';
import { formatUZS } from '@/lib/format';
import { cn } from '@/lib/utils';
import { createOrder } from '@/services/orderService';
import type { CustomerType, DeliveryMethod, PaymentMethod } from '@/types/database';

const checkoutSchema = z
  .object({
    customerType: z.enum(['individual', 'business']),
    fullName: z.string().trim().min(2, 'Укажите ФИО контактного лица'),
    phone: z
      .string()
      .trim()
      .min(9, 'Укажите корректный номер телефона')
      .regex(/^[+\d\s()-]{9,20}$/, 'Некорректный формат телефона'),
    email: z.string().trim().email('Укажите корректный email для подтверждения'),
    companyName: z.string().trim().optional(),
    inn: z.string().trim().optional(),
    legalAddress: z.string().trim().optional(),
    deliveryMethod: z.enum(['pickup', 'tashkent', 'regions']),
    region: z.string().trim().min(2, 'Выберите регион'),
    address: z.string().trim().optional(),
    paymentMethod: z.enum(['invoice', 'cash', 'card']),
    comment: z.string().trim().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.customerType === 'business') {
      if (!data.companyName || data.companyName.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['companyName'],
          message: 'Укажите наименование компании',
        });
      }
      if (!data.inn || !/^\d{9}$/.test(data.inn)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['inn'],
          message: 'ИНН должен содержать 9 цифр',
        });
      }
    }
    if (data.deliveryMethod !== 'pickup' && (!data.address || data.address.length < 5)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['address'],
        message: 'Укажите адрес доставки',
      });
    }
  });

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export function CheckoutPage() {
  const navigate = useNavigate();
  const { s } = useSiteI18n();
  const {
    items,
    subtotalUzs,
    promoCode,
    discountUzs,
    deliveryMethod: cartDeliveryMethod,
    deliveryUzs,
    totalUzs,
    setDeliveryMethod,
    clearCart,
  } = useCart();

  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerType: 'business',
      fullName: '',
      phone: '+998 ',
      email: '',
      companyName: '',
      inn: '',
      legalAddress: '',
      deliveryMethod: cartDeliveryMethod,
      region: 'Ташкент',
      address: '',
      paymentMethod: 'invoice',
      comment: '',
    },
  });

  const customerType = watch('customerType');
  const deliveryMethod = watch('deliveryMethod');
  const paymentMethod = watch('paymentMethod');
  const region = watch('region');

  const handleDeliveryChange = (next: DeliveryMethod) => {
    setValue('deliveryMethod', next, { shouldValidate: true });
    setDeliveryMethod(next);
  };

  const onSubmit = async (values: CheckoutFormValues) => {
    if (items.length === 0) return;
    setSubmitting(true);
    try {
      const order = await createOrder({
        customerType: values.customerType,
        fullName: values.fullName,
        phone: values.phone,
        email: values.email,
        companyName: values.customerType === 'business' ? values.companyName : undefined,
        inn: values.customerType === 'business' ? values.inn : undefined,
        legalAddress: values.customerType === 'business' ? values.legalAddress : undefined,
        deliveryMethod: values.deliveryMethod,
        region: values.region,
        address: values.deliveryMethod === 'pickup' ? undefined : values.address,
        paymentMethod: values.paymentMethod,
        comment: values.comment || undefined,
        promoCode: promoCode ?? undefined,
        subtotalUzs,
        discountUzs,
        deliveryUzs,
        totalUzs,
        items: items.map(({ product, quantity }) => ({
          productId: product.id,
          sku: product.sku,
          name: product.name,
          slug: product.slug,
          imageUrl: product.imageUrl,
          unitPriceUzs: product.priceUzs,
          quantity,
          lineTotalUzs: product.priceUzs * quantity,
        })),
      });

      clearCart();
      toast.success(`Заказ ${order.orderNumber} успешно оформлен`);
      navigate(`/order-success/${order.orderNumber}`);
    } catch {
      toast.error('Не удалось оформить заказ. Попробуйте ещё раз.');
    } finally {
      setSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[70vh] bg-graphite-50 pb-16">
        <PageHero eyebrow={s.checkout.eyebrow} title={s.checkout.emptyTitle} breadcrumbs={[{ label: s.checkout.eyebrow }]} />
        <div className="industrial-container pt-12">
          <div className="rounded-2xl border border-graphite-200 bg-white px-6 py-16 text-center shadow-sm">
            <h2 className="font-display text-2xl font-bold text-navy-950">{s.checkout.emptyTitle}</h2>
            <p className="mt-2 text-sm text-graphite-600">{s.checkout.emptyDesc}</p>
            <Button variant="electric" className="mt-6" asChild>
              <Link to="/catalog">{s.cart.goCatalog}</Link>
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-graphite-50 pb-16">
      <PageHero
        eyebrow={s.checkout.eyebrow}
        title={s.checkout.title}
        description={s.checkout.desc}
        breadcrumbs={[
          { label: s.nav.cart, href: '/cart' },
          { label: s.checkout.eyebrow },
        ]}
      />

      <div className="industrial-container pt-8">
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-8 lg:grid-cols-12">
          {/* Left Form Column */}
          <div className="space-y-6 lg:col-span-8">
            {/* Step 1: Customer Type & Contacts */}
            <section className="rounded-2xl border border-graphite-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-xl font-extrabold text-navy-950">{s.checkout.step1}</h2>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {(
                  [
                    { id: 'business', title: s.checkout.business, desc: s.checkout.businessDesc, icon: Building2 },
                    { id: 'individual', title: s.checkout.individual, desc: s.checkout.individualDesc, icon: User },
                  ] as const
                ).map((type) => {
                  const Icon = type.icon;
                  const active = customerType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setValue('customerType', type.id as CustomerType, { shouldValidate: true })}
                      className={cn(
                        'flex items-start gap-3 rounded-xl border p-4 text-left transition-all',
                        active
                          ? 'border-electric-500 bg-electric-50/70 ring-1 ring-electric-500/40'
                          : 'border-graphite-200 hover:border-graphite-400'
                      )}
                    >
                      <div
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-lg',
                          active ? 'bg-navy-900 text-electric-400' : 'bg-graphite-100 text-graphite-600'
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy-950">{type.title}</div>
                        <div className="text-xs text-graphite-500">{type.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="fullName">{s.checkout.fullName}</Label>
                  <Input id="fullName" placeholder="Рустам Исмаилов" {...register('fullName')} />
                  {errors.fullName && <p className="text-xs text-red-600">{errors.fullName.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone">{s.checkout.phone}</Label>
                  <Input id="phone" placeholder="+998 90 123 45 67" {...register('phone')} />
                  {errors.phone && <p className="text-xs text-red-600">{errors.phone.message}</p>}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">{s.checkout.email}</Label>
                  <Input id="email" type="email" placeholder="zakupki@company.uz" {...register('email')} />
                  {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
                </div>
              </div>

              {customerType === 'business' && (
                <div className="mt-5 grid gap-4 rounded-xl border border-graphite-200 bg-graphite-50 p-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <Label htmlFor="companyName">{s.checkout.companyName}</Label>
                    <Input id="companyName" placeholder="ООО «ТехноСтрой»" {...register('companyName')} />
                    {errors.companyName && <p className="text-xs text-red-600">{errors.companyName.message}</p>}
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="inn">{s.checkout.inn}</Label>
                    <Input id="inn" maxLength={9} placeholder="305481920" {...register('inn')} />
                    {errors.inn && <p className="text-xs text-red-600">{errors.inn.message}</p>}
                  </div>
                  <div className="space-y-1.5 sm:col-span-2">
                    <Label htmlFor="legalAddress">{s.checkout.legalAddress}</Label>
                    <Input id="legalAddress" placeholder="г. Ташкент, Мирзо-Улугбекский р-н..." {...register('legalAddress')} />
                  </div>
                </div>
              )}
            </section>

            {/* Step 2: Delivery */}
            <section className="rounded-2xl border border-graphite-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-electric-600" />
                <h2 className="font-display text-xl font-extrabold text-navy-950">{s.checkout.step2}</h2>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {DELIVERY_OPTIONS.map((option) => {
                  const active = deliveryMethod === option.id;
                  const isFreeByThreshold =
                    'freeFrom' in option && option.freeFrom && subtotalUzs - discountUzs >= option.freeFrom;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => handleDeliveryChange(option.id)}
                      className={cn(
                        'flex flex-col rounded-xl border p-4 text-left transition-all',
                        active
                          ? 'border-electric-500 bg-electric-50/70 ring-1 ring-electric-500/40'
                          : 'border-graphite-200 hover:border-graphite-400'
                      )}
                    >
                      <div className="text-sm font-bold text-navy-950">{option.title}</div>
                      <div className="mt-1 flex-1 text-xs text-graphite-600">{option.eta}</div>
                      <div className="mt-2 font-mono text-xs font-bold text-navy-950">
                        {option.price === 0 || isFreeByThreshold ? s.cart.free : formatUZS(option.price)}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>{s.checkout.region}</Label>
                  <Select value={region} onValueChange={(v) => setValue('region', v, { shouldValidate: true })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {UZBEKISTAN_REGIONS.map((reg) => (
                        <SelectItem key={reg} value={reg}>
                          {reg}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.region && <p className="text-xs text-red-600">{errors.region.message}</p>}
                </div>

                {deliveryMethod !== 'pickup' && (
                  <div className="space-y-1.5">
                    <Label htmlFor="address">{s.checkout.address}</Label>
                    <Input id="address" placeholder="Улица, дом, ориентир" {...register('address')} />
                    {errors.address && <p className="text-xs text-red-600">{errors.address.message}</p>}
                  </div>
                )}
              </div>
            </section>

            {/* Step 3: Payment & Comment */}
            <section className="rounded-2xl border border-graphite-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-electric-600" />
                <h2 className="font-display text-xl font-extrabold text-navy-950">{s.checkout.step3}</h2>
              </div>

              <div className="mt-4 space-y-2.5">
                {PAYMENT_OPTIONS.map((opt) => {
                  const active = paymentMethod === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setValue('paymentMethod', opt.id as PaymentMethod, { shouldValidate: true })}
                      className={cn(
                        'flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-all',
                        active
                          ? 'border-electric-500 bg-electric-50/70 ring-1 ring-electric-500/40'
                          : 'border-graphite-200 hover:border-graphite-400'
                      )}
                    >
                      <div
                        className={cn(
                          'mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2',
                          active ? 'border-electric-500 bg-electric-500' : 'border-graphite-300'
                        )}
                      >
                        {active && <span className="h-2 w-2 rounded-full bg-navy-950" />}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy-950">{opt.title}</div>
                        <div className="text-xs text-graphite-600">{opt.description}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 space-y-1.5">
                <Label htmlFor="comment">{s.checkout.comment}</Label>
                <Textarea
                  id="comment"
                  rows={3}
                  placeholder="Пожелания по дате отгрузки, контакт прораба, необходимость паспорта или сертификатов..."
                  {...register('comment')}
                />
              </div>
            </section>
          </div>

          {/* Right Summary Sidebar */}
          <aside className="lg:col-span-4">
            <div className="sticky top-[132px] rounded-2xl border border-graphite-200 bg-white p-6 shadow-sm">
              <h3 className="font-display text-lg font-extrabold text-navy-950">{s.checkout.summaryTitle}</h3>

              <div className="mt-4 max-h-72 divide-y divide-graphite-100 overflow-y-auto pr-1">
                {items.map(({ product, quantity }) => (
                  <div key={product.id} className="flex gap-3 py-3">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="h-14 w-14 shrink-0 rounded-md border border-graphite-200 bg-graphite-100 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="line-clamp-1 text-sm font-bold text-navy-900">{product.name}</div>
                      <div className="font-mono text-xs text-graphite-500">
                        {quantity} × {formatUZS(product.priceUzs)}
                      </div>
                      <div className="price-uzs text-xs font-bold text-navy-950">
                        {formatUZS(product.priceUzs * quantity)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-graphite-600">
                  <span>{s.cart.equipment}</span>
                  <span className="price-uzs font-medium text-navy-900">{formatUZS(subtotalUzs)}</span>
                </div>
                {discountUzs > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>{s.cart.discount} ({promoCode})</span>
                    <span className="price-uzs font-semibold">−{formatUZS(discountUzs)}</span>
                  </div>
                )}
                <div className="flex justify-between text-graphite-600">
                  <span>{s.cart.delivery}</span>
                  <span className="price-uzs font-medium text-navy-900">
                    {deliveryUzs === 0 ? s.cart.free : formatUZS(deliveryUzs)}
                  </span>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex items-baseline justify-between">
                <span className="font-bold text-navy-900">{s.cart.toPay}</span>
                <span className="price-uzs text-2xl font-extrabold text-navy-950">{formatUZS(totalUzs)}</span>
              </div>

              <Button
                type="submit"
                variant="electric"
                size="xl"
                className="mt-5 w-full"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    {s.checkout.submitting}
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="h-5 w-5" />
                    {s.checkout.submit}
                  </>
                )}
              </Button>

              <Button variant="ghost" size="sm" className="mt-2 w-full" asChild>
                <Link to="/cart">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  {s.checkout.backToCart}
                </Link>
              </Button>

              <div className="mt-4 flex items-start gap-2 rounded-lg bg-graphite-50 p-3 text-[11px] text-graphite-600">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-electric-600" />
                Официальный договор, ЭСФ и гарантийный талон. Менеджер свяжется для подтверждения перед отгрузкой.
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}


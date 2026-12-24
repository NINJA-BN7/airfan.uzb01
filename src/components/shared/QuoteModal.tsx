import { useState } from 'react';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { submitInquiry } from '@/services/inquiryService';

const quoteSchema = z.object({
  name: z.string().trim().min(2, 'Укажите ваше имя (минимум 2 символа)'),
  phone: z
    .string()
    .trim()
    .min(9, 'Укажите корректный номер телефона')
    .regex(/^[+\d\s()-]{9,20}$/, 'Некорректный формат телефона'),
  company: z.string().trim().optional(),
  email: z.string().trim().email('Укажите корректный email').or(z.literal('')).optional(),
  message: z.string().trim().min(6, 'Опишите объект или задачу (минимум 6 символов)'),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

interface QuoteModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productSku?: string;
  productName?: string;
  defaultTopic?: 'consultation' | 'quote';
}

export function QuoteModal({
  open,
  onOpenChange,
  productSku,
  productName,
  defaultTopic = 'quote',
}: QuoteModalProps) {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: '',
      phone: '+998 ',
      company: '',
      email: '',
      message: productName
        ? `Прошу подготовить коммерческое предложение и сроки поставки по позиции ${productName} (${productSku ?? ''}).`
        : '',
    },
  });

  useEffect(() => {
    if (open) {
      setSubmitted(false);
      reset({
        name: '',
        phone: '+998 ',
        company: '',
        email: '',
        message: productName
          ? `Прошу подготовить коммерческое предложение и сроки поставки по позиции ${productName} (${productSku ?? ''}).`
          : '',
      });
    }
  }, [open, productName, productSku, reset]);

  const onSubmit = async (values: QuoteFormValues) => {
    await submitInquiry({
      name: values.name,
      phone: values.phone,
      company: values.company || undefined,
      email: values.email || undefined,
      topic: defaultTopic,
      message: values.message,
      productSku,
      productName,
    });
    setSubmitted(true);
    toast.success('Заявка успешно отправлена', {
      description: 'Инженер AIRFAN свяжется с вами в течение 30 минут.',
    });
    try {
      await submitInquiry({
        name: values.name,
        phone: values.phone,
        company: values.company || undefined,
        email: values.email || undefined,
        topic: defaultTopic,
        message: values.message,
        productSku,
        productName,
      });
      setSubmitted(true);
      toast.success('Заявка успешно отправлена', {
        description: 'Инженер AIRFAN свяжется с вами в течение 30 минут.',
      });
    } catch {
      toast.error('Не удалось отправить заявку. Попробуйте ещё раз.');
    }
  };

  const handleClose = (nextOpen: boolean) => {
    onOpenChange(nextOpen);
    if (!nextOpen) {
      setTimeout(() => {
        setSubmitted(false);
        reset();
      }, 200);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-lg">
        {submitted ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="font-display text-xl font-bold text-navy-900">Запрос принят в работу</h3>
            <p className="mt-2 max-w-sm text-sm text-graphite-600">
              Мы подготовим коммерческое предложение с НДС, техническим паспортом и сроками отгрузки со склада в Ташкенте.
            </p>
            <Button variant="electric" className="mt-6" onClick={() => handleClose(false)}>
              Вернуться на сайт
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>
                {productName ? 'Запрос коммерческого предложения' : 'Инженерная консультация AIRFAN'}
              </DialogTitle>
              <DialogDescription>
                {productName
                  ? `Позиция: ${productName} · Арт. ${productSku}`
                  : 'Подберём промышленный вентилятор, рассчитаем производительность и подготовим КП с НДС.'}
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit(onSubmit)} className="mt-2 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="quote-name">Контактное лицо *</Label>
                  <Input id="quote-name" placeholder="Азиз Каримов" {...register('name')} />
                  {errors.name && <p className="text-xs text-red-600">{errors.name.message}</p>}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="quote-phone">Телефон *</Label>
                  <Input id="quote-phone" placeholder="+998 90 123 45 67" {...register('phone')} />
                  {errors.phone && <p className="text-xs text-red-600">{errors.phone.message}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="quote-company">Компания (B2B)</Label>
                  <Input id="quote-company" placeholder="ООО «...»" {...register('company')} />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="quote-email">Email для КП</Label>
                  <Input id="quote-email" type="email" placeholder="info@company.uz" {...register('email')} />
                  {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="quote-message">Задача / количество / объект *</Label>
                <Textarea
                  id="quote-message"
                  rows={3}
                  placeholder="Например: нужен подбор вентиляции для склада 1 200 м², высота потолков 8 м"
                  {...register('message')}
                />
                {errors.message && <p className="text-xs text-red-600">{errors.message.message}</p>}
              </div>

              <Button type="submit" variant="electric" size="lg" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Отправка...
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    Отправить запрос
                  </>
                )}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}


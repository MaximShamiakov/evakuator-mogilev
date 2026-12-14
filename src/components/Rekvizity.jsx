import { LEGAL_INFO, CONTACTS } from '../data';

export default function Rekvizity() {
  return (
    <div className="section bg-white min-h-[80vh]">
      <div className="container-custom">
        <h1 className="section-title mb-12">Реквизиты</h1>
        
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-brand-black">Сведения об индивидуальном предпринимателе</h2>
          <dl className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-y-4 gap-x-8 text-sm">
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Полное наименование</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.fullName}</dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">УНП</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.unp}</dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Дата государственной регистрации</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.registrationDate}</dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Регистрирующий орган</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.registrationAuthority}</dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Адрес места жительства</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.address}</dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Основной вид деятельности</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.activity}</dd></div>
          </dl>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6 text-brand-black">Контактная информация</h2>
          <dl className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-y-4 gap-x-8 text-sm">
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Телефон</dt><dd className="text-brand-black py-3 border-b border-brand-rule"><a href={CONTACTS.phoneMainLink} className="hover:text-brand-orange transition">{CONTACTS.phoneMain}</a></dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Электронная почта</dt><dd className="text-brand-black py-3 border-b border-brand-rule"><a href={`mailto:${CONTACTS.email}`} className="hover:text-brand-orange transition">{CONTACTS.email}</a></dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Режим работы</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{CONTACTS.workHours}</dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Формат оказания услуг</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.serviceFormat}</dd></div>
          </dl>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6 text-brand-black">Банковские реквизиты</h2>
          <dl className="grid grid-cols-1 md:grid-cols-[300px_1fr] gap-y-4 gap-x-8 text-sm">
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Наименование банка</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.bankName}</dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Расчётный счёт (IBAN)</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.iban}</dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">BIC / SWIFT</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.swift}</dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Валюта счёта</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.bankCurrency}</dd></div>
            <div className="contents"><dt className="text-brand-muted py-3 border-b border-brand-rule">Адрес банка</dt><dd className="text-brand-black py-3 border-b border-brand-rule">{LEGAL_INFO.bankAddress}</dd></div>
          </dl>
        </section>
      </div>
    </div>
  );
}
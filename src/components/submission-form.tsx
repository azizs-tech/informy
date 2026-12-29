"use client";

import { FormEvent, useState } from "react";
import { useLocale } from "@/components/locale-provider";

type SubmissionType = "cases" | "news";
const labels = {
  en: { title:"Title",summary:"Short summary",body:"Your experience or information",contact:"Email (optional, for follow-up)",category:"Category",source:"Source URL (optional)",review:"I agree that the Informy team may review and edit this submission for clarity and safety.",publish:"I give permission for this material to be published after editorial approval. I understand identifying details may be removed.",send:"Send for review",sending:"Sending…",success:"Thank you. Your submission has been received and is waiting for review.",error:"Could not submit. Please check the fields and try again.",privacy:"Do not include passport numbers, document scans, home addresses, or other sensitive personal information.",categories:{immigration:"Immigration",education:"Education",announcements:"Announcements", "student-life":"Student life"} },
  fa: { title:"عنوان",summary:"خلاصه کوتاه",body:"تجربه یا اطلاعات شما",contact:"ایمیل (اختیاری، برای پیگیری)",category:"دسته‌بندی",source:"پیوند منبع (اختیاری)",review:"موافقم که تیم Informy این مطلب را برای وضوح و ایمنی بررسی و ویرایش کند.",publish:"اجازه می‌دهم این مطلب پس از تأیید تحریریه منتشر شود و می‌دانم اطلاعات هویتی ممکن است حذف شوند.",send:"ارسال برای بررسی",sending:"در حال ارسال…",success:"سپاسگزاریم. مطلب شما دریافت شد و در انتظار بررسی است.",error:"ارسال انجام نشد. لطفاً اطلاعات را بررسی و دوباره تلاش کنید.",privacy:"شماره گذرنامه، تصویر مدارک، نشانی منزل یا اطلاعات حساس شخصی را وارد نکنید.",categories:{immigration:"مهاجرت",education:"آموزش",announcements:"اطلاعیه‌ها","student-life":"زندگی دانشجویی"} },
  ru: { title:"Заголовок",summary:"Краткое описание",body:"Ваш опыт или информация",contact:"Электронная почта (необязательно)",category:"Категория",source:"Ссылка на источник (необязательно)",review:"Я согласен(на), что команда Informy может проверить и отредактировать материал для ясности и безопасности.",publish:"Я разрешаю публикацию материала после редакционной проверки и понимаю, что идентифицирующие сведения могут быть удалены.",send:"Отправить на проверку",sending:"Отправка…",success:"Спасибо. Материал получен и ожидает проверки.",error:"Не удалось отправить. Проверьте поля и попробуйте ещё раз.",privacy:"Не указывайте номера паспортов, сканы документов, домашние адреса и другие конфиденциальные данные.",categories:{immigration:"Миграция",education:"Образование",announcements:"Объявления","student-life":"Жизнь студентов"} },
  ar: { title:"العنوان",summary:"ملخص قصير",body:"تجربتك أو معلوماتك",contact:"البريد الإلكتروني (اختياري)",category:"الفئة",source:"رابط المصدر (اختياري)",review:"أوافق على أن يراجع فريق Informy هذا الإرسال ويحرره من أجل الوضوح والسلامة.",publish:"أمنح الإذن بنشر هذه المادة بعد الموافقة التحريرية، وأفهم أنه قد تتم إزالة التفاصيل التي تكشف الهوية.",send:"إرسال للمراجعة",sending:"جارٍ الإرسال…",success:"شكراً لك. تم استلام مشاركتك وهي بانتظار المراجعة.",error:"تعذر الإرسال. تحقق من الحقول وحاول مرة أخرى.",privacy:"لا تدرج أرقام جواز السفر أو صور الوثائق أو عناوين المنزل أو أي بيانات شخصية حساسة.",categories:{immigration:"الهجرة",education:"التعليم",announcements:"الإعلانات","student-life":"حياة الطلاب"} }
} as const;

export default function SubmissionForm({ type }: { type: SubmissionType }) {
  const { locale } = useLocale();
  const copy = labels[locale];
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState("");
  const [error,setError] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true); setMessage("");
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload = {
      locale,
      title: form.get("title"),
      summary: form.get("summary"),
      body: form.get("body"),
      contact: form.get("contact"),
      category: form.get("category"),
      sourceUrl: form.get("sourceUrl"),
      consentToReview: form.get("consentToReview") === "on",
      consentToPublish: form.get("consentToPublish") === "on",
      website: form.get("website")
    };
    try {
      const response = await fetch(`/api/submissions/${type}`, { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify(payload) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? copy.error);
      setError(false); setMessage(copy.success); formElement.reset();
    } catch (e) { setError(true); setMessage(e instanceof Error ? e.message : copy.error); }
    finally { setBusy(false); }
  }
  return <form className="form-page" onSubmit={submit}>
    {type === "news" && <label>{copy.category}<select name="category" required><option value="immigration">{copy.categories.immigration}</option><option value="education">{copy.categories.education}</option><option value="announcements">{copy.categories.announcements}</option><option value="student-life">{copy.categories["student-life"]}</option></select></label>}
    <label>{copy.title}<input name="title" minLength={5} maxLength={160} required /></label>
    <label>{copy.summary}<textarea name="summary" minLength={10} maxLength={400} rows={2} required /></label>
    <label>{copy.body}<textarea name="body" minLength={80} maxLength={12000} rows={8} required /></label>
    {type === "news" && <label>{copy.source}<input name="sourceUrl" type="url" placeholder="https://" /></label>}
    <label>{copy.contact}<input name="contact" type="email" maxLength={254} /></label>
    <div aria-hidden="true" style={{position:"absolute",left:"-10000px",width:1,height:1,overflow:"hidden"}}><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
    <label className="checkbox-row"><input type="checkbox" name="consentToReview" required />{copy.review}</label>
    <label className="checkbox-row"><input type="checkbox" name="consentToPublish" required />{copy.publish}</label>
    <p className="form-note">{copy.privacy}</p>
    <button className="solid-link" type="submit" disabled={busy}>{busy ? copy.sending : copy.send}</button>
    {message && <p role="status" aria-live="polite" style={{color:error?"#b42318":"#167647"}}>{message}</p>}
  </form>;
}

import { getAttribution } from './analytics';

export type LeadPayload = {
  lead_type: string;
  name?: string;
  phone: string;
  car_model?: string;
  car_year?: string;
  service?: string;
  problem?: string;
  preferred_time?: string;
  contact_method?: string;
  consent_personal_data?: boolean;
  consent_privacy?: boolean;
};

export const submitLead = async (payload: LeadPayload) => {
  const response = await fetch('/api/lead.php', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json'
    },
    body: JSON.stringify({
      ...payload,
      ...getAttribution(),
      created_at: new Date().toISOString()
    })
  });

  const data = (await response.json().catch(() => null)) as { success?: boolean; message?: string } | null;

  if (!response.ok || !data?.success) {
    throw new Error(data?.message || 'Не удалось отправить заявку. Попробуйте позвонить или написать в WhatsApp.');
  }

  return data;
};

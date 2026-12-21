<script setup lang="ts">
import AppAlert from '@/components/base/AppAlert.vue'
import AppInput from '@/components/base/AppInput.vue'
import AppTextarea from '@/components/base/AppTextarea.vue'
import type { FormApi } from '@/composables/useForm'

export interface ContactFormValues extends Record<string, unknown> {
  full_name: string
  email: string
  phone: string
  alt_phone: string
  note: string
  /** Only used when the `referrer` prop is on (buyback interest form). */
  referrer_name?: string
  referrer_phone?: string
}

/**
 * "Personal Information" step for interest submissions.
 * `referrer` shows the optional "Referrer's Name / Phone" fields from the Figma buyback design.
 */
defineProps<{ form: FormApi<ContactFormValues>; referrer?: boolean }>()
</script>

<template>
  <div class="contact-form">
    <AppAlert v-if="form.errors._form" tone="danger">{{ form.errors._form }}</AppAlert>
    <AppInput
      v-model="form.values.full_name"
      label="Full Name"
      placeholder="Enter full legal name"
      autocomplete="name"
      size="lg"
      :error="form.errors.full_name"
      required
      @blur="form.touch('full_name')"
    />
    <AppInput
      v-model="form.values.email"
      label="Email address"
      type="email"
      placeholder="Enter email"
      autocomplete="email"
      size="lg"
      :error="form.errors.email"
      required
      @blur="form.touch('email')"
    />
    <div class="contact-form__row">
      <AppInput
        v-model="form.values.phone"
        label="Phone number"
        type="tel"
        placeholder="Enter phone number"
        autocomplete="tel"
        size="lg"
        :error="form.errors.phone"
        required
        @blur="form.touch('phone')"
      />
      <AppInput
        v-model="form.values.alt_phone"
        label="Alt phone number"
        type="tel"
        placeholder="Enter phone number"
        size="lg"
        :error="form.errors.alt_phone"
        @blur="form.touch('alt_phone')"
      />
    </div>
    <div v-if="referrer" class="contact-form__row contact-form__row--referrer">
      <AppInput
        v-model="form.values.referrer_name"
        label="Referrer's Name"
        optional
        placeholder="Enter Name"
        size="lg"
        :error="form.errors.referrer_name"
        @blur="form.touch('referrer_name')"
      />
      <AppInput
        v-model="form.values.referrer_phone"
        label="Referrer's Phone"
        optional
        type="tel"
        placeholder="Enter phone number"
        size="lg"
        :error="form.errors.referrer_phone"
        @blur="form.touch('referrer_phone')"
      />
    </div>
    <AppTextarea v-model="form.values.note" label="Note" optional placeholder="Enter note" :maxlength="1000" :error="form.errors.note" />
  </div>
</template>

<style scoped>
.contact-form {
  display: grid;
  gap: 22px;
}

.contact-form__row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 16px;
}

/* Phones: the referrer fields go one under the other (as in Figma) so their long labels don't wrap or misalign.
   Only this row changes; the Phone / Alt phone row keeps its existing layout. */
@media (max-width: 767px) {
  .contact-form__row--referrer {
    grid-template-columns: minmax(0, 1fr);
    gap: 22px;
  }
}
</style>

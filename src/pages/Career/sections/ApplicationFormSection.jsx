import { useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { applicationContent, jobOpenings } from '../../../data/jobs';
import { useFormValidation } from '../../../hooks/useFormValidation';
import { Container } from '../../../components/ui/Container';
import { Section } from '../../../components/ui/Section';
import { SectionHeading } from '../../../components/ui/SectionHeading';
import { Input } from '../../../components/ui/Input';
import { Select } from '../../../components/ui/Select';
import { FileInput } from '../../../components/ui/FileInput';
import { Textarea } from '../../../components/ui/Textarea';
import { Button } from '../../../components/ui/Button';
import { Reveal } from '../../../components/motion/Reveal';

const initialValues = {
  name: '',
  email: '',
  phone: '',
  position: '',
  experience: '',
  portfolio: '',
  resume: null,
  coverNote: '',
};

const experienceOptions = [
  'Less than 1 year',
  '1–2 years',
  '2–4 years',
  '4+ years',
];

function validateApplication(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  }
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (values.phone.replace(/\D/g, '').length < 8) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!values.position) {
    errors.position = 'Please select a position.';
  }
  if (!values.experience) {
    errors.experience = 'Please select your level of experience.';
  }
  if (
    values.portfolio.trim() &&
    !/^https?:\/\/.+\..+/i.test(values.portfolio.trim())
  ) {
    errors.portfolio = 'Please enter a valid URL starting with http:// or https://.';
  }
  if (!values.resume) {
    errors.resume = 'Please attach your resume (PDF or DOCX).';
  }
  if (!values.coverNote.trim() || values.coverNote.trim().length < 20) {
    errors.coverNote = 'Please include a short cover note (at least 20 characters).';
  }
  return errors;
}

export function ApplicationFormSection({ selectedRole }) {
  const positionOptions = jobOpenings.map((job) => job.title);

  const {
    values,
    errors,
    isSubmitting,
    isSubmitted,
    handleChange,
    handleInputEvent,
    handleSubmit,
    resetForm,
  } = useFormValidation(initialValues, validateApplication);

  useEffect(() => {
    if (selectedRole) {
      handleChange('position', selectedRole);
    }
  }, [handleChange, selectedRole]);

  return (
    <Section id="career-application-form" tone="cream" bordered>
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <Reveal className="lg:col-span-4">
            <SectionHeading
              eyebrow={applicationContent.eyebrow}
              title={applicationContent.title}
              subtitle={applicationContent.subtitle}
            />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8">
            <div className="border border-espresso/12 p-7 sm:p-10 bg-cream">
              {isSubmitted ? (
                <div
                  role="status"
                  className="border border-caramel/45 bg-sand/35 p-7 space-y-4"
                >
                  <div className="flex items-center gap-3 text-espresso">
                    <CheckCircle2 className="w-5 h-5 text-caramel shrink-0" aria-hidden="true" />
                    <h3 className="font-display text-2xl font-normal tracking-[-0.015em]">{applicationContent.successTitle}</h3>
                  </div>
                  <p className="text-sm text-mist leading-relaxed">
                    {applicationContent.successMessage}
                  </p>
                  <div className="pt-2">
                    <Button type="button" variant="outline" size="sm" onClick={resetForm}>
                      Submit another application
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit()} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Full Name"
                      name="name"
                      value={values.name}
                      onChange={handleInputEvent}
                      placeholder="Devika Menon"
                      autoComplete="name"
                      error={errors.name}
                      required
                    />
                    <Input
                      label="Email Address"
                      name="email"
                      type="email"
                      value={values.email}
                      onChange={handleInputEvent}
                      placeholder="devika@example.com"
                      autoComplete="email"
                      error={errors.email}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Input
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      value={values.phone}
                      onChange={handleInputEvent}
                      placeholder="+91 98470 00000"
                      autoComplete="tel"
                      error={errors.phone}
                      required
                    />
                    <Select
                      label="Position"
                      name="position"
                      value={values.position}
                      onChange={handleInputEvent}
                      options={positionOptions}
                      placeholder="Select a role"
                      error={errors.position}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Select
                      label="Experience"
                      name="experience"
                      value={values.experience}
                      onChange={handleInputEvent}
                      options={experienceOptions}
                      placeholder="Years of relevant experience"
                      error={errors.experience}
                      required
                    />
                    <Input
                      label="Portfolio / LinkedIn URL"
                      name="portfolio"
                      type="url"
                      value={values.portfolio}
                      onChange={handleInputEvent}
                      placeholder="https://linkedin.com/in/your-profile"
                      error={errors.portfolio}
                    />
                  </div>

                  <FileInput
                    label="Resume / CV"
                    name="resume"
                    file={values.resume}
                    onFileChange={(file) => handleChange('resume', file)}
                    error={errors.resume}
                    required
                  />

                  <Textarea
                    label="Cover Note"
                    name="coverNote"
                    value={values.coverNote}
                    onChange={handleInputEvent}
                    placeholder="Tell us briefly what draws you to specialty coffee, baking, or hospitality at Mesa..."
                    rows={5}
                    error={errors.coverNote}
                    required
                  />

                  <div className="pt-2">
                    <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                      {isSubmitting ? 'Submitting application...' : 'Submit Application'}
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}


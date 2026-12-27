import { EmailConfirmation } from 'features/emailСonfirmation';
import { RegistrationForm } from 'features/registrationForm';

export function RegistrationPage() {
  return (
    <div>
      <RegistrationForm />
      <EmailConfirmation />
    </div>
  );
}

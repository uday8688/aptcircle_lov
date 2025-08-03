
import { useSEO } from "@/hooks/useSEO";
import SignupForm from '@/components/SignupForm';

const Signup = () => {
  useSEO('signup');
  return <SignupForm />;
};

export default Signup;

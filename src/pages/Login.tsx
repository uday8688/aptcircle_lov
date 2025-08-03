
import { useSEO } from "@/hooks/useSEO";
import LoginForm from '@/components/LoginForm';

const Login = () => {
  useSEO('login');
  return <LoginForm />;
};

export default Login;

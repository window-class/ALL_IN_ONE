import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Toast() {
  return (
    <div>
      <ToastContainer position="top-center" autoClose={3000} />
      <InsertPage />
    </div>
  );
}
export default Toast;
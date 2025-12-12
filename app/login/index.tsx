import { useRef } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";

import { useLazyLoginQuery } from "~/api/loginSlice";

export default function Login() {
    const loginRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [loginUser, result] = useLazyLoginQuery();

  const handleSubmit = (event: SubmitEvent) => {
      event.preventDefault();

      const data = {
          username: loginRef?.current?.value || '',
          password: passwordRef?.current?.value || '',
      };

      loginUser(data).then((result) => {
          navigate("/rounds")
      });
  }

  return (
      <form onSubmit={handleSubmit}>
        <legend>Войти</legend>
        <div>
          <label htmlFor="login">Имя пользователя:</label>
          <input name="login" type="text" ref={loginRef} minLength={3} />
        </div>
        <div>
          <label htmlFor="password">Пароль:</label>
          <input name="password" type="password" ref={passwordRef} />
        </div>
        <button>Войти</button>
      </form>
  );
}

import { Link, useNavigate } from 'react-router-dom';
import { useState, type SubmitEvent } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';

import { Input } from '../../components/input';
import { auth, db } from '../../services/firebaseConnection';

export function Register() {
  const [nome, setNome] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otherPassword, setOtherPassword] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();

    if (email === '' || password === '' || otherPassword === '') {
      alert('Preencha todos os campos!');
      return;
    }

    if (password !== otherPassword) {
      alert('As senhas não coincidem!');
      return;
    }

    const usernameNormalizado = username.trim().toLowerCase();
    const reservados = ['admin', 'login', 'register'];

    if (
      !/^[a-z0-9_-]{3,20}$/.test(usernameNormalizado) ||
      reservados.includes(usernameNormalizado)
    ) {
      alert('Username inválido!');
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then(async (userCredential) => {
        const uid = userCredential.user.uid;

        await setDoc(doc(db, 'users', uid), {
          nome: nome,
          username: usernameNormalizado,
          created_at: new Date(),
        });

        navigate(`/admin`, { replace: true });
      })
      .catch((error) => {
        if (error.code == 'auth/email-already-in-use') {
          alert('Esse email já está sendo utilizado!');
        }
        if (error.code == 'auth/weak-password') {
          alert('A senha precisa ter pelo menos 6 caracteres!');
        }
      });
  }

  return (
    <div className="flex w-full h-screen items-center justify-center flex-col">
      <Link to="/">
        <h1 className="mt-11 text-white mb-1 font-bold text-5xl">
          Dev
          <span className="bg-linear-to-r from-yellow-500 to-orange-400 bg-clip-text text-transparent">
            Link
          </span>
        </h1>
      </Link>

      <p className="mt-2 text-white mb-7">
        Tenha seus links importantes em um só lugar!
      </p>

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-xl flex flex-col px-4"
      >
        <Input
          placeholder="Digite seu Nome"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <Input
          placeholder="Digite seu username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <Input
          placeholder="Digite seu email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <Input
          placeholder="Digite sua senha"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Input
          placeholder="Repita sua senha"
          type="password"
          value={otherPassword}
          onChange={(e) => setOtherPassword(e.target.value)}
        />

        <button
          type="submit"
          className="h-9 bg-blue-600 rounded-md border-0 text-lg font-medium text-white
                    transition-transform hover:scale-101 cursor-pointer"
        >
          Criar Conta
        </button>
      </form>
    </div>
  );
}

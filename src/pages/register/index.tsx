import { Link, useNavigate } from 'react-router-dom';
import { useState, type SubmitEvent } from 'react';
import {
  createUserWithEmailAndPassword,
  deleteUser,
  type User,
} from 'firebase/auth';
import { FirebaseError } from 'firebase/app';
import { doc, runTransaction } from 'firebase/firestore';

import { Input } from '../../components/input';
import { auth, db } from '../../services/firebaseConnection';

export function Register() {
  const [nome, setNome] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otherPassword, setOtherPassword] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();

    if (
      nome.trim() === '' ||
      email === '' ||
      password === '' ||
      otherPassword === ''
    ) {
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

    let contaCriada: User | undefined;

    try {
      const { user } = await createUserWithEmailAndPassword(
        auth,
        email,
        password,
      );
      contaCriada = user;

      await runTransaction(db, async (transaction) => {
        const userRef = doc(db, 'users', usernameNormalizado);

        const snapshot = await transaction.get(userRef);
        if (snapshot.exists()) {
          throw new Error('username-em-uso');
        }

        transaction.set(userRef, {
          uid: user.uid,
          nome: nome.trim(),
          username: usernameNormalizado,
          created_at: new Date(),
        });
      });

      navigate(`/admin`, { replace: true });
    } catch (error) {
      console.log(`Erro ao realizar o cadastro: ${error}`);

      if (contaCriada) {
        await deleteUser(contaCriada).catch((deleteError) => {
          console.log(`Erro ao desfazer o cadastro: ${deleteError}`);
        });
      }

      const code = error instanceof FirebaseError ? error.code : '';

      if (error instanceof Error && error.message === 'username-em-uso') {
        alert('O username informado já existe!');
      } else if (code === 'auth/email-already-in-use') {
        alert('Esse email já está sendo utilizado!');
      } else if (code === 'auth/weak-password') {
        alert('A senha precisa ter pelo menos 6 caracteres!');
      } else {
        alert('Não foi possível criar a conta. Tente novamente.');
      }
    }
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

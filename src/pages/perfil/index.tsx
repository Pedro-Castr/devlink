import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaYoutube } from 'react-icons/fa';
import {
  doc,
  getDoc,
  getDocs,
  collection,
  orderBy,
  query,
  where,
  limit,
} from 'firebase/firestore';

import { db } from '../../services/firebaseConnection';
import { Social } from '../../components/social';

interface UsuarioProps {
  id: string;
  nome: string;
  username: string;
}

interface LinkProps {
  id: string;
  name: string;
  url: string;
  background: string;
  color: string;
}

interface SocialLinkProps {
  facebook: string;
  instagram: string;
  youtube: string;
}

export function Perfil() {
  const [usuario, setUsuario] = useState<UsuarioProps>();
  const [links, setLinks] = useState<LinkProps[]>();
  const [socialLinks, setSocialLinks] = useState<SocialLinkProps>();

  const { username } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    async function loadUsuario() {
      const userRef = collection(db, 'users');
      const whereRef = where('username', '==', username);
      const queryRef = query(userRef, whereRef, limit(1));

      const snapshot = await getDocs(queryRef);
      if (snapshot.empty) {
        navigate('*');
        return;
      }

      const usuario = {
        id: snapshot.docs[0].id,
        nome: snapshot.docs[0].data().nome,
        username: snapshot.docs[0].data().username,
      } as UsuarioProps;

      setUsuario(usuario);
    }

    loadUsuario();
  }, [navigate, username]);

  useEffect(() => {
    function loadLinks() {
      if (!usuario) return;

      const linkRef = collection(db, 'links');
      const queryRef = query(
        linkRef,
        orderBy('created_at', 'asc'),
        where('uid', '==', usuario.id),
      );

      getDocs(queryRef).then((snapshot) => {
        const lista = [] as LinkProps[];

        snapshot.forEach((doc) => {
          lista.push({
            id: doc.id,
            name: doc.data().name,
            url: doc.data().url,
            color: doc.data().color,
            background: doc.data().background,
          });
        });

        setLinks(lista);
      });
    }

    loadLinks();
  }, [usuario]);

  useEffect(() => {
    function loadSocialLinks() {
      const docRef = doc(db, 'social', 'link');

      getDoc(docRef).then((snapshot) => {
        if (snapshot.data() !== undefined) {
          setSocialLinks({
            facebook: snapshot.data()?.facebook,
            instagram: snapshot.data()?.instagram,
            youtube: snapshot.data()?.youtube,
          });
        }
      });
    }

    loadSocialLinks();
  }, []);

  return (
    <div className="flex flex-col w-full py-4 items-center justify-center">
      <h1 className="md:text-4xl text-3xl font-bold text-white mt-20">
        {usuario?.nome}
      </h1>

      <span className="text-gray-50 mb-5 mt-3">Veja meus links</span>

      <main className="flex flex-col w-11/12 max-w-xl text-center">
        {links?.map((link) => (
          <section
            key={link.id}
            className="mb-4 w-full py-2 rounded-lg select-none transition-transform hover:scale-101 cursor-pointer"
            style={{ backgroundColor: link.background, color: link.color }}
          >
            <a href={link.url} target="_blank">
              <p className="text-base md:text-lg">{link.name}</p>
            </a>
          </section>
        ))}

        {socialLinks && Object.keys(socialLinks).length > 0 && (
          <footer className="flex justify-center gap-3 my-4">
            <Social url={socialLinks.youtube}>
              <FaYoutube size={35} color="#fff" />
            </Social>

            <Social url={socialLinks.facebook}>
              <FaFacebook size={35} color="#fff" />
            </Social>

            <Social url={socialLinks.instagram}>
              <FaInstagram size={35} color="#fff" />
            </Social>
          </footer>
        )}
      </main>
    </div>
  );
}

import React, { useState } from 'react';
import { Carousel, Modal, ModalBody } from 'flowbite-react';
import guitar from '../../assets/guita.png';
import love from '../../assets/love.png';
import avatar from '../../assets/avatar.png';
import close from '../../assets/close.svg';
import google from '../../assets/google.png';

import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth';

import { auth, provider } from '../Firebase/Firebase';

const Login = ({ toggleModal, status }) => {
  const [emailMode, setEmailMode] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, provider);
      toggleModal();
    } catch (error) {
      alert(error.message);
    }
  };

  const loginWithEmail = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      toggleModal();
    } catch (error) {
      alert(error.message);
    }
  };

  const createAccount = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      toggleModal();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <Modal
      show={status}
      popup={true}
      size="md"
      onClose={toggleModal}
      className="bg-black rounded-none"
      theme={{
        content: {
          base: "relative w-full p-4 md:h-auto",
          inner: "relative flex max-h-[90dvh] flex-col rounded-lg bg-white shadow",
        },
      }}
    >
      {/* TOP AREA */}
      <div
        className="p-6 pl-2 pr-2 bg-white"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          onClick={toggleModal}
          src={close}
          alt=""
          className="w-6 absolute z-10 top-4 right-4 cursor-pointer"
        />

        {!emailMode && (
          <Carousel
            slide={false}
            className="w-full h-44 pb-5 rounded-none"
            theme={{
              root: { base: "relative w-full h-full" },
              indicators: {
                active: { off: "bg-gray-300", on: "bg-teal-300" },
                base: "h-2 w-2 rounded-full",
                wrapper:
                  "absolute bottom-2 left-1/2 flex -translate-x-1/2 space-x-3",
              },
              item: {
                base: "flex flex-col justify-start items-center pt-4 px-2 static !important",
              },
            }}
          >
            <div className="flex flex-col items-center justify-center">
              <img className="w-24 pb-5" src={guitar} alt="" />
              <p className="w-60 sm:w-72 text-center pb-5 font-semibold text-[#002f34]">
                Help us become one of the safest place to buy and sell.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <img className="w-24 pb-5" src={love} alt="" />
              <p className="w-60 sm:w-72 text-center pb-5 font-semibold text-[#002f34]">
                Close deals from the comfort of your home
              </p>
            </div>

            <div className="flex flex-col items-center justify-center">
              <img className="w-24 pb-5" src={avatar} alt="" />
              <p className="w-60 sm:w-72 text-center pb-5 font-semibold text-[#002f34]">
                Keep all your favourite
              </p>
            </div>
          </Carousel>
        )}
      </div>

      {/* BODY */}
      <ModalBody
        className="bg-white p-0 rounded-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 pt-0">

          {/* GOOGLE BUTTON */}
          {!emailMode && (
            <>
              <div
                onClick={loginWithGoogle}
                className="flex items-center justify-center rounded-md border-2 border-gray-300 p-5 relative h-8 cursor-pointer active:bg-teal-100"
              >
                <img className="w-7 absolute left-2" src={google} alt="" />
                <p className="text-sm text-gray-500">Continue with Google</p>
              </div>

              <div className="pt-5 flex flex-col items-center justify-center">
                <p className="font-semibold text-sm">OR</p>
                <p
                  className="font-bold text-sm pt-3 underline underline-offset-4 cursor-pointer"
                  onClick={() => setEmailMode(true)}
                >
                  Login With Email
                </p>
              </div>
            </>
          )}

          {/* EMAIL LOGIN FORM */}
          {emailMode && (
            <>
              <input
                type="email"
                placeholder="Enter Email"
                className="w-full border p-2 rounded-md mb-3"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />

              <input
                type="password"
                placeholder="Enter Password"
                className="w-full border p-2 rounded-md mb-4"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                onClick={loginWithEmail}
                className="w-full bg-[#002f34] text-white py-2 rounded-md font-medium hover:bg-[#003b42]"
              >
                Login
              </button>

              <p
                className="text-center text-sm mt-3 underline cursor-pointer text-[#002f34]"
                onClick={createAccount}
              >
                Create New Account
              </p>
            </>
          )}

          <div className="pt-10 sm:pt-20 flex flex-col items-center justify-center">
            <p className="text-xs">All your personal details are safe with us</p>
            <p className="text-xs pt-5 text-center">
              If you continue, you are accepting <span>OLX Terms and Conditions and Privacy Policy</span>
            </p>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};

export default Login;

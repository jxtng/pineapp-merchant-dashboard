import { CgDanger } from "react-icons/cg";
import Modal from "./modal";
import { PrimaryButton } from "../button/button";
import { useAtom } from "jotai";
import { authAtom } from "@/src/store/authAtoms";
import { notify } from "@/src/utils/function";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";

type LogoutProps = {
  closeModal: () => void;
  isOpen: boolean;
};

const LogoutModal = ({ isOpen, closeModal }: LogoutProps) => {
  const router = useRouter();
  const [auth, setAuth] = useAtom(authAtom);
  const handleLogout = async () => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem("auth");
    }

    Cookies.remove("token", {
      path: "/",
      domain: ".pinebusinessgrow.com",
    });

    notify("You have been logged out", { type: "success" });

    if ((auth as any)?.type?.toLowerCase() === "merchant") {
      router.push("/sign-in/business");
    } else if ((auth as any)?.type?.toLowerCase() === "super") {
      router.push("/sign-in/super-admin");
    } else {
      router.push("/sign-in/admin");
    }

    setTimeout(() => {
      router.refresh();
    }, 500);

    setAuth(null);
    closeModal();
  };
  return (
    <Modal isOpen={isOpen} onClose={closeModal} className="max-w-lg">
      <CgDanger size={"2x"} className="w-12 h-12 mx-auto text-red-500" />
      <div className="min-h-[20vh] grid place-items-center">
        <p>Are you sure you want to logout?</p>
        <div className="flex gap-4 max-sm:flex-col max-sm:mt-5">
          <PrimaryButton onClick={closeModal}>No, Cancel</PrimaryButton>
          <PrimaryButton onClick={handleLogout} variant="red">
            Yes, Logout
          </PrimaryButton>
        </div>
      </div>
    </Modal>
  );
};

export default LogoutModal;

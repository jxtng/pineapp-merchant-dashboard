"use client";
import { useModal } from "../components/modals/modal";

export default function Home() {
  const { isOpen, openModal, closeModal } = useModal();
  return <main className="flex-col flex gap-3 w-full h-full"></main>;
}

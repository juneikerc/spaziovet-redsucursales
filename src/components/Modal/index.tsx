import { Slot, component$ } from "@builder.io/qwik";
import ImagesIcon from "@/icons/Images.svg";

interface Props {
  modalId: string;
  icon: "schedule" | "images";
}

export default component$<Props>(({ modalId, icon }) => {
  const renderIcon = (icon: "pros" | "cons" | "schedule" | "images") => {
    switch (icon) {
      case "schedule":
        return (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            class="icon icon-tabler icon-tabler-alarm-filled"
            width="25"
            height="25"
            viewBox="0 0 24 24"
            stroke-width="1.5"
            stroke="#00b341"
            fill="none"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path
              d="M16 6.072a8 8 0 1 1 -11.995 7.213l-.005 -.285l.005 -.285a8 8 0 0 1 11.995 -6.643zm-4 2.928a1 1 0 0 0 -1 1v3l.007 .117a1 1 0 0 0 .993 .883h2l.117 -.007a1 1 0 0 0 .883 -.993l-.007 -.117a1 1 0 0 0 -.993 -.883h-1v-2l-.007 -.117a1 1 0 0 0 -.993 -.883z"
              stroke-width="0"
              fill="currentColor"
            />
            <path
              d="M6.412 3.191a1 1 0 0 1 1.273 1.539l-.097 .08l-2.75 2a1 1 0 0 1 -1.273 -1.54l.097 -.08l2.75 -2z"
              stroke-width="0"
              fill="currentColor"
            />
            <path
              d="M16.191 3.412a1 1 0 0 1 1.291 -.288l.106 .067l2.75 2a1 1 0 0 1 -1.07 1.685l-.106 -.067l-2.75 -2a1 1 0 0 1 -.22 -1.397z"
              stroke-width="0"
              fill="currentColor"
            />
          </svg>
        );
      case "images":
        return (
          <img src={ImagesIcon.src} height={25} width={25} alt="images-icon" />
        );
      default:
        return null;
    }
  };

  return (
    <>
      <button
        onClick$={() => {
          const dialog = document.getElementById(modalId) as HTMLDialogElement;
          dialog.showModal();
        }}
        class="modal-button"
      >
        {renderIcon(icon)}
      </button>
      <dialog
        onClick$={() => {
          const dialog = document.getElementById(modalId) as HTMLDialogElement;
          dialog.close();
        }}
        id={modalId}
        class="dialog"
      >
        <div
          onClick$={(e) => {
            e.stopPropagation();
          }}
          class="dialog-box"
        >
          <Slot />
          <div class="modal-action">
            <form method="dialog">
              <button class="dialog-action">Cerrar</button>
            </form>
          </div>
        </div>
      </dialog>
    </>
  );
});

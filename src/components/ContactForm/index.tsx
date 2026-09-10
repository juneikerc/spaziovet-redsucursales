import { $, component$, useSignal, useStyles$ } from "@builder.io/qwik";
import styles from "./styles.css?inline";
import { websiteData } from "@/website/config";

type ContactFormProps = {
  withFormDescription: boolean;
  heading?: string;
  content?: string;
};

export default component$<ContactFormProps>(
  ({ withFormDescription, heading = "Contáctanos", content }) => {
    useStyles$(styles);

    const name = useSignal("");
    const email = useSignal("");
    const message = useSignal("");
    const company = useSignal("");
    const isSubmitting = useSignal(false);
    const isSubmitted = useSignal(false);
    const acceptTerms = useSignal(false);

    const handleSubmit = $(async () => {
      if (!acceptTerms.value) {
        alert("Por favor acepta los términos y condiciones para continuar.");
        return;
      }

      // Validación básica
      if (
        name.value.trim() === "" ||
        email.value.trim() === "" ||
        message.value.trim() === ""
      ) {
        alert("Por favor, completa todos los campos obligatorios.");
        return;
      }

      // Honeypot anti-spam: si está relleno, no enviamos nada pero mostramos éxito
      if (company.value.trim() !== "") {
        isSubmitted.value = true;
        // Reset form after submission
        setTimeout(() => {
          name.value = "";
          email.value = "";
          message.value = "";
          acceptTerms.value = false;
          isSubmitted.value = false;
        }, 7000);
        return;
      }

      isSubmitting.value = true;

      try {
        const bodyData = {
          name: name.value.trim(),
          email: email.value.trim(),
          message: message.value.trim(),
          path: window.location.pathname,
        };

        const endpoint =
          "https://niches-contacts.juneikerc.workers.dev/contact";

        const response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(bodyData),
        });

        let data: any = {};
        try {
          data = await response.json();
        } catch {}

        if (response.status === 201 || response.ok) {
          isSubmitted.value = true;
          // Reset form after submission
          setTimeout(() => {
            name.value = "";
            email.value = "";
            message.value = "";
            acceptTerms.value = false;
            isSubmitted.value = false;
          }, 7000);
        } else if (response.status === 422) {
          alert(
            data?.messageResponse ||
              "Formulario inválido. Por favor, revisa tus datos."
          );
        } else if (response.status === 403) {
          alert(
            data?.messageResponse || "Origin no permitido para esta solicitud."
          );
        } else if (response.status === 500) {
          alert(
            data?.messageResponse ||
              "Error interno. Por favor, intenta de nuevo más tarde."
          );
        } else {
          alert(
            data?.messageResponse ||
              "Error inesperado. Por favor, intenta de nuevo."
          );
        }
      } catch (error) {
        alert(
          "Error de red inesperado. Por favor, intenta de nuevo más tarde."
        );
      } finally {
        isSubmitting.value = false;
      }
    });

    return (
      <div class="form-wrapper">
        {withFormDescription && (
          <div class="form-description">
            <h2>{heading}</h2>
            <div dangerouslySetInnerHTML={content}></div>
          </div>
        )}

        {isSubmitted.value ? (
          <div class="alert success-message">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
              <polyline points="22 4 12 14.01 9 11.01"></polyline>
            </svg>
            <div>
              <h3>¡Gracias por contactarnos en {websiteData.siteName}!</h3>
              <p>
                Tu mensaje fue enviado correctamente. Te responderemos lo antes
                posible.
              </p>
            </div>
          </div>
        ) : (
          <form class="form" preventdefault:submit onSubmit$={handleSubmit}>
            <div
              style={{
                position: "absolute",
                left: "-9999px",
                top: "auto",
                width: "1px",
                height: "1px",
                overflow: "hidden",
              }}
              aria-hidden="true"
            >
              <label>
                Empresa
                <input
                  bind:value={company}
                  type="text"
                  name="company"
                  autocomplete="off"
                  tabIndex={-1}
                />
              </label>
            </div>
            <div class="flex-divider">
              <label class="label" for="name">
                Nombre completo
                <input
                  bind:value={name}
                  class="input-text"
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Tu nombre completo"
                  autocomplete="name"
                  required
                />
              </label>
              <label class="label" for="email">
                Correo electrónico
                <input
                  bind:value={email}
                  class="input-text"
                  type="email"
                  placeholder="tucorreo@ejemplo.com"
                  id="email"
                  name="email"
                  autocomplete="email"
                  required
                />
              </label>
            </div>

            <label class="label" for="message">
              Mensaje
              <textarea
                bind:value={message}
                class="textarea"
                id="message"
                name="message"
                autocomplete="off"
                placeholder="Escribe tu mensaje aquí..."
                required
              />
            </label>

            <div class="checkbox-container">
              <input
                type="checkbox"
                id="terms"
                bind:checked={acceptTerms}
                required
              />
              <label for="terms">
                Acepto los términos y condiciones de privacidad
              </label>
            </div>

            <button
              class={`submit-button ${isSubmitting.value ? "submitting" : ""}`}
              type="submit"
              disabled={isSubmitting.value}
            >
              {isSubmitting.value ? (
                <>
                  <span class="spinner"></span>
                  Enviando...
                </>
              ) : (
                "Enviar mensaje"
              )}
            </button>
          </form>
        )}
      </div>
    );
  }
);

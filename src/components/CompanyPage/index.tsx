import { websiteData } from "@/website/config";
import {
  component$,
  useSignal,
  useStyles$,
  useVisibleTask$,
} from "@builder.io/qwik";
import { marked } from "marked";
import styles from "./styles.css?inline";
import QProsConsTable from "./QprosConsTable";

type BusinessData = {
  id: string;
  name: string;
  address: string;
  latitude: number | null | undefined;
  longitude: number | null | undefined;
  city: string;
  state: string;
  rating: number;
  services: any;
  pros_cons: any;
  body: string;
  whatsapp: string | number | null;
  phone: string | number | null;
};

export default component$(() => {
  const company = useSignal<BusinessData | null>();

  useStyles$(styles);

  useVisibleTask$(async () => {
    const urlFragment = window.location.hash.substring(1);

    const parts = urlFragment.split("_");

    const typeBusinessParam = decodeURIComponent(parts[0]); // "mechanic"

    const companyId = parts[1];

    console.log(urlFragment);

    const domain = import.meta.env.PROD
      ? websiteData.url
      : "http://localhost:4321";

    const data = await fetch(`${domain}/${typeBusinessParam}.json`);
    const json = await data.json();

    const companyData = json.data.find(
      (company: BusinessData) => company.id === companyId
    );

    company.value = companyData;

    document.title = `${companyData.name} - ${companyData.city}, ${companyData.state}`;
  });

  return company.value ? (
    <div class="max-width-824">
      <h1 class="company-title">{company.value.name}</h1>
      <div class="buttons-wrapper">
        {company.value.whatsapp && (
          <a
            href={`https://wa.me/${company.value.whatsapp}`}
            class="whatsapp-button"
          >
            {/* <img src="/icons/Whatsapp.svg" alt="Whatsapp" /> */}
            <span>Whatsapp</span>
          </a>
        )}
        <a href={`tel:${company.value.phone}`} class="phone-button">
          {/* <img src="/icons/Phone.svg" alt="Phone" /> */}
          <span>Teléfono</span>
        </a>
      </div>
      {company.value.services && (
        <div class="card-services">
          <h2>¿Qué servicios puedes encontrar en {company.value.name}?</h2>
          <ul>
            {company.value.services.services.map((service: any) => (
              <li>{service}</li>
            ))}
          </ul>
        </div>
      )}

      <div class="card-location">
        <h2>📍 ¿Dónde puedes encontrar a {company.value.name}?</h2>
        <iframe
          class="map-iframe"
          src={`https://www.google.com/maps?q=${company.value.latitude},${company.value.longitude}&z=15&output=embed`}
          allowFullscreen
          loading="lazy"
        ></iframe>
        <div dangerouslySetInnerHTML={`${marked(company.value.body)}`} />
      </div>

      {company.value.pros_cons && (
        <div class="table-card">
          <h2>
            📢 ¿Qué opinan los clientes de{" "}
            <span style="color: #3f51b5;">{company.value.name}</span>?
          </h2>
          <QProsConsTable
            pros={company.value.pros_cons.pros}
            cons={company.value.pros_cons.cons}
          />
        </div>
      )}
    </div>
  ) : (
    <div style={{ height: "100vh" }}>
      <h2>...Loading</h2>
    </div>
  );
});

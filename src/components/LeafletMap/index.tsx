import { component$, useStyles$, useVisibleTask$ } from "@builder.io/qwik";
import styles from "./styles.css?inline";
import { calculateMidpoint } from "@/helpers/calculate-mid-point";
import { normalizeCompanyId } from "@/helpers/normalize-company-id";
import type { OrganizationEnum, State } from "@/types";
import { websiteData } from "@/website/config";

interface Props {
  typeBusiness: OrganizationEnum;
  city: string;
  currentState: State;
}

type BusinessData = {
  id: string;
  name: string;
  address: string;
  latitude: number | null | undefined;
  longitude: number | null | undefined;
  city: string;
  rating: number;
  state: string;
};

export default component$<Props>(({ typeBusiness, city, currentState }) => {
  useStyles$(styles);

  useVisibleTask$(async () => {
    const domain = import.meta.env.PROD
      ? websiteData.url
      : "http://localhost:4321";
    const data = await fetch(`${domain}/${typeBusiness}.json`);
    const json = await data.json();
    // Filter the JSON data to include only companies that match the current city and state
    const renderData = json.data
      .filter(
        (company: BusinessData) =>
          // Check if the company's city matches the current city (case-insensitive)
          company.city.toLowerCase() === city.toLowerCase() &&
          // Check if the company's state matches the current state's full name (case-insensitive)
          (company.state.toLowerCase() === currentState.name.toLowerCase() ||
            // OR if the company's state matches the current state's abbreviation (case-insensitive)
            company.state.toLowerCase() ===
              currentState.abbreviation.toLowerCase())
      )
      .sort((a: BusinessData, b: BusinessData) => b.rating - a.rating)
      .filter((_: any, i: number) => i < 26);

    const coors = renderData.map((item: BusinessData) => ({
      latitude: item.latitude as number,
      longitude: item.longitude as number,
    }));

    const leaflet = await import("leaflet");
    const L = leaflet.default;

    const centerPoint = calculateMidpoint(coors);
    const mapInit = L.map("map", {
      center: [centerPoint.latitude, centerPoint.longitude],
      zoom: 12,
    });
    const osm = L.tileLayer(
      "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }
    ).addTo(mapInit);

    const markers: L.Marker[] = [];
    const customIcon = L.icon({
      iconUrl: "/location-icon.png", // Reemplaza con la URL de tu icono personalizado
      iconSize: [32, 32], // Tamaño del icono
      iconAnchor: [16, 32], // Punto de anclaje del icono
      popupAnchor: [0, -32], // Punto de anclaje del popup
    });

    renderData.forEach((elem: any) => {
      const marker = L.marker([Number(elem.latitude), Number(elem.longitude)], {
        icon: customIcon,
      })
        .addTo(mapInit)
        .bindPopup(
          `<article style="min-width:300px;z-index:2000;" ><h3 style="font-size:1.2rem;" >${elem.name}</h3><div><p style="color:red; font-size:1.1rem" >⬆️ Arriba de esta ventana hay un BOTÓN ROJO presionalo para cerrar y conocer toda la información acerca de <strong>${elem.name}</strong></p></div></article>`
        ); // Reemplaza con el contenido que desees

      marker.addEventListener("click", () => {
        const element = document.getElementById(
          normalizeCompanyId(elem.name)
        ) as HTMLDivElement;

        const y = element.getBoundingClientRect().top + window.scrollY;
        window.scroll({
          top: y - 80,
          behavior: "smooth",
        });
      });

      markers.push(marker);
    });
    const Basemaps = {
      OSM: osm,
    };
    const Overlaymaps = {
      Markers: L.layerGroup(markers), // Agrupa todos los marcadores en un LayerGroup
    };
    L.control.layers(Basemaps, Overlaymaps).addTo(mapInit);

    function checkMarkersInView() {
      var bounds = mapInit.getBounds();
      var markersInView = false;

      markers.forEach(function (marker) {
        if (bounds.contains(marker.getLatLng())) {
          markersInView = true;
        }
      });

      if (!markersInView) {
        L.popup()
          .setLatLng(mapInit.getCenter())
          .setContent("No hay negocios disponibles en esta área")
          .openOn(mapInit);
      }
    }

    // Evento que se dispara cuando el usuario termina de mover el mapa
    mapInit.on("moveend", checkMarkersInView);

    // Verificar al inicio
    checkMarkersInView();
  });

  return <div class="map-wrapper" id="map"></div>;
});

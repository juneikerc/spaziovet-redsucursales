import { component$, useStyles$, useVisibleTask$ } from "@builder.io/qwik";
import styles from "./styles.css?inline";
import { calculateMidpoint } from "@/helpers/calculate-mid-point";
import { normalizeCompanyId } from "@/helpers/normalize-company-id";
import { OrganizationEnum, type State } from "@/types";
import { websiteData } from "@/website/config";
import { statesData } from "@/website/states";
import { formatSlug } from "@/helpers/format-slug";
import { categoryLink } from "@/helpers/category-links";

type BusinessData = {
  id: string;
  name: string;
  address: string;
  latitude: number | null | undefined;
  longitude: number | null | undefined;
  city: string;
  state: string;
};

export default component$(() => {
  useStyles$(styles);

  // const typeBusiness = useSignal<BusinessEnum>(BusinessEnum.CatholicChurches)

  useVisibleTask$(async () => {
    const fragment = window.location.hash;

    const cleanFragment = fragment.substring(1);

    const parts = cleanFragment.split("_");

    const typeBusinessParam = decodeURIComponent(parts[0]);
    const stateParam = decodeURIComponent(parts[1]);
    const cityParam = decodeURIComponent(parts[2]);
    const companyId = parts[3];

    const currentState = statesData.find(
      (state) =>
        state.name.toLowerCase() === stateParam?.toLowerCase() ||
        state.abbreviation.toLowerCase() === stateParam?.toLowerCase()
    ) as State;

    const domain = import.meta.env.PROD
      ? websiteData.url
      : "http://localhost:4321";
    const data = await fetch(`${domain}/${typeBusinessParam}.json`);
    const json = await data.json();
    const renderData = json.data
      .filter(
        (company: BusinessData) =>
          company.city.toLowerCase() === cityParam.toLowerCase() &&
          (company.state.toLowerCase() === currentState.name.toLowerCase() ||
            company.state.toLowerCase() ===
              currentState.abbreviation.toLowerCase())
      )
      .filter((_: any, i: number) => i < 66);

    console.log(renderData);

    const coors = renderData.map((item: BusinessData) => ({
      latitude: item.latitude as number,
      longitude: item.longitude as number,
    }));

    const currentCompany = renderData.find(
      (item: BusinessData) => item.id === companyId
    );

    const leaflet = await import("leaflet");
    const L = leaflet.default;

    const centerPoint = !companyId
      ? calculateMidpoint(coors)
      : {
          latitude: currentCompany.latitude,
          longitude: currentCompany.longitude,
        };

    const mapInit = L.map("map", {
      center: [centerPoint.latitude, centerPoint.longitude],
      zoom: !companyId ? 11 : 18,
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
      iconUrl: "/pin-location.svg", // Reemplaza con la URL de tu icono personalizado
      iconSize: [54, 54], // Tamaño del icono
      iconAnchor: [27, 54], // Punto de anclaje del icono
      popupAnchor: [0, -32], // Punto de anclaje del popup
    });

    renderData.forEach((elem: any) => {
      console.log(elem);
      const marker = L.marker([Number(elem.latitude), Number(elem.longitude)], {
        icon: customIcon,
      })
        .addTo(mapInit)
        .bindPopup(
          `<article style="min-width:300px;z-index:2000;" ><h3 style="font-size:1.2rem;" >${
            elem.name
          }</h3><div><p><strong>Dirección ➡️:</strong> <a href="https://www.google.com/maps/dir/?api=1&destination=${
            elem.latitude
          },${elem.longitude}" style="color:red;" >${
            elem.address
          }</a> <a style="font-size:1.2rem;" class="popup-link" href="/${categoryLink(
            typeBusinessParam as OrganizationEnum
          )}/${formatSlug(
            cityParam
          )}-${currentState.abbreviation.toLowerCase()}/#${normalizeCompanyId(
            elem.name
          )}" ><span style="color: #fff;" >🔗 Ver detalles</span></a></p></div></article>`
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

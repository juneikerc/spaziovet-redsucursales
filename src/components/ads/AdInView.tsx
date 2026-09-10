import { component$, useVisibleTask$ } from "@builder.io/qwik";

export default component$(() => {
  useVisibleTask$(() => {
    if (typeof window !== "undefined" && window.googletag) {
      // Ejecutar directamente el código de Google AdManager
      var Content5_slot;
      window.googletag.cmd.push(function () {
        var mapping = window.googletag
          .sizeMapping()
          .addSize([1, 1], ["fluid"], [250, 250]) // Para móviles
          .addSize(
            [250, 250],
            [
              [300, 250],
              [336, 280],
            ]
          ) // Para tablets
          .addSize(
            [250, 250],
            [
              [300, 250],
              [336, 280],
            ]
          ) // Para escritorios
          .build();

        Content5_slot = window.googletag
          .defineSlot(
            "/22250597679/BloquesWortise/BloquesWortise_Content5",
            ["fluid", [300, 250], [250, 250], [336, 280]],
            "Content5"
          )
          .defineSizeMapping(mapping)
          .setCollapseEmptyDiv(true)
          .addService(window.googletag.pubads());

        window.googletag.pubads().enableLazyLoad({
          fetchMarginPercent: 20,
          renderMarginPercent: 10,
          mobileScaling: 2.0,
        });

        window.googletag.enableServices();
      });

      window.googletag.cmd.push(function () {
        window.googletag.display("Content5");
      });
    }
  });

  return (
    <>
      <div id="Content5" class="ad-wrapper"></div>
      <style>
        {`
          .ad-wrapper {
            max-width: 1124px;
            margin: 0 auto;
            min-height: 140px;
            margin-top: 1rem;
          }
        `}
      </style>
    </>
  );
});

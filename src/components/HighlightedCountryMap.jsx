import { geoCentroid } from "d3-geo";
import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  Marker,
  Sphere
} from "react-simple-maps";
import worldAtlas from "world-atlas/countries-50m.json";

export default function HighlightedCountryMap({ countryId }) {
  return (
    <div className="country-map" role="img" aria-label="World map with one country highlighted">
      <ComposableMap
        width={800}
        height={390}
        projection="geoEqualEarth"
        projectionConfig={{ center: [8, 8], scale: 145 }}
      >
        <Sphere id="country-map-sphere" fill="#eef9fc" stroke="#8bbdca" strokeWidth={0.8} />
        <Graticule fill="transparent" stroke="#c5dfe6" strokeWidth={0.45} />
        <Geographies geography={worldAtlas}>
          {({ geographies }) => {
            const highlightedCountry = geographies.find(
              (geography) => String(geography.id).padStart(3, "0") === countryId
            );

            return (
              <>
                {geographies.map((geography) => {
                  const isHighlighted =
                    String(geography.id).padStart(3, "0") === countryId;
                  const fill = isHighlighted ? "#ffd24a" : "#b8d8df";
                  const stroke = isHighlighted ? "#9b6500" : "#ffffff";

                  return (
                    <Geography
                      className={isHighlighted ? "highlighted-country" : ""}
                      geography={geography}
                      key={geography.rsmKey}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={isHighlighted ? 1.8 : 0.5}
                      tabIndex={-1}
                      style={{
                        default: { fill, stroke, outline: "none" },
                        hover: { fill, stroke, outline: "none" },
                        pressed: { fill, stroke, outline: "none" }
                      }}
                    />
                  );
                })}

                {highlightedCountry && (
                  <Marker coordinates={geoCentroid(highlightedCountry)}>
                    <circle className="country-locator-ring" r={7} />
                    <circle className="country-locator-dot" r={2.5} />
                  </Marker>
                )}
              </>
            );
          }}
        </Geographies>
      </ComposableMap>
    </div>
  );
}

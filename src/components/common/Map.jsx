import PropTypes from "prop-types";
import React from "react";
import { cn } from "../../libs/utils";

const Map = ({ src, className, ...props }) => {
  return (
    <>
      <iframe
        src={src}
        width="100%"
        height="450"
        className={cn("border-0 mt-8 sm:mt-12 mb-16 sm:mb-24 h-[300px] sm:h-[400px] md:h-[450px] invert-100", className)}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        {...props}
      ></iframe>
    </>
  );
};

Map.propTypes = {
  src: PropTypes.string.isRequired,
  className: PropTypes.string,
};

export default Map;

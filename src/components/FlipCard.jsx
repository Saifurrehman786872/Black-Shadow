import React from "react";
import PropTypes from "prop-types";
import Button from "./Button";

const FlipCard = (props) => {
  return (
    <div className="featured-services__block">
      <div
        className="featured-services__block-inner bg-cover "
        style={{ backgroundImage: `url('${props.img}')` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-80 rounded-sm"></div>
        <div className="featured-services__block-body px-8">
          {/* <img src={props.icon} alt="" className="w-18" /> */}
          <div className="text-[50px] text-[#006164]">{props.icon}</div>
          {/* <p className="featured-services__block-description">
            {props.shortDisc}
          </p> */}
          <h3 className="featured-services__block-title font-barlow font-medium  text-white">
            {props.title}
          </h3>
        </div>
        <div className="featured-services__overlay">
          <div className="featured-services__overlay-content">
            <p>{props.description}</p>
            <Button text={props.btnText} />
          </div>
        </div>
      </div>
    </div>
  );
};

// Default props for the component
FlipCard.defaultProps = {
  img: "",
  title: "Default Title",
  shortDisc: "Short description here.",
  description: "Detailed description goes here.",
  btnText: "Learn More",
};

// Prop types validation
FlipCard.propTypes = {
  img: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  shortDisc: PropTypes.string.isRequired,
  description: PropTypes.string.isRequired,
  btnText: PropTypes.string.isRequired,
};

export default FlipCard;

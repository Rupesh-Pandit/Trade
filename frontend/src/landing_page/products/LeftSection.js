import React from "react";

function LeftSection({
  imageUrl,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container px-5">
      <div className="row ">
        <div className="col-6  ">
          <img src={imageUrl} alt="image" style={{ width: "" }} />
        </div>
        <div className="col-1"></div>
        <div className="col-4 mt-5">
          <h4 className=" mb-3 ">{productName}</h4>
          <p className=" lh-lg">{productDescription}</p>
          <div className="mb-4 ">
            <a href={tryDemo} style={{ textDecoration: "none" }}>
              Try Demo <i class="fa-solid fa-arrow-right"></i>
            </a>
            <a
              href={learnMore}
              style={{ marginLeft: "6rem", textDecoration: "none" }}
            >
              Try Demo <i class="fa-solid fa-arrow-right"></i>
            </a>
          </div>
          <div>
            <a href={googlePlay}>
              <img
                style={{ width: "35%" }}
                src="media\images\googlePlayBadge.svg"
                alt="google -batch"
              />
            </a>
            <a href={appStore} style={{ marginLeft: "3rem" }}>
              <img
                style={{ width: "35%" }}
                src="media\images\appstoreBadge.svg"
                alt=""
              />
            </a>
          </div>
        </div>
        <div className="col-1"></div>
      </div>
    </div>
  );
}

export default LeftSection;

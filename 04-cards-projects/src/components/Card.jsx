import React from 'react';
import { Bookmark } from 'lucide-react';

const Card = (props) => {
  return (
    <div className="card">
      <div className="top">
        <img src={props.brandLogo} alt={props.company} />
        <button>
          Save <Bookmark size={13} />
        </button>
      </div>

      <div className="center">
        <h3>
          {props.company}
          <span>{props.datePosted}</span>
        </h3>

        <h2>{props.post}</h2>
      </div>

      <div className="tags">
        <span>{props.tag1}</span>
        <span>{props.tag2}</span>
      </div>

      <div className="bottom">
        <div>
          <div>
            <h3>{props.pay}</h3>
            <p>{props.location}</p>
          </div>

          <button>Apply Now</button>
        </div>
      </div>
    </div>
  );
};

export default Card;
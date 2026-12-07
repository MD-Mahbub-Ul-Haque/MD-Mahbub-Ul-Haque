import React from "react";
import "../about/style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { Container, Row, Col } from "react-bootstrap";
import { meta, awards, projects, media } from "../../content_option";

export const Projects = () => {
  return (
    <HelmetProvider>
      <Container className="About-header">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Projects & Awards | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>
        <Row className="mb-5 mt-3 pt-md-3">
          <Col lg="8">
            <h1 className="display-4 mb-4">Projects & Awards</h1>
            <hr className="t_border my-4 ml-0 text-left" />
          </Col>
        </Row>

        <Row className="sec_sp">
          <Col lg="5">
            <h3 className="color_sec py-4">Awards & Fellowship</h3>
          </Col>
          <Col lg="7">
            {awards.map((award, i) => (
              <div className="service_ py-2" key={i}>
                <h5 className="service__title">{award}</h5>
              </div>
            ))}
          </Col>
        </Row>

        <Row className="sec_sp">
          <Col lg="5">
            <h3 className="color_sec py-4">Research Projects</h3>
          </Col>
          <Col lg="7">
            {projects.map((data, i) => (
              <div className="service_ py-4" key={i}>
                <h5 className="service__title">
                  {data.link ? (
                    <a href={data.link} target="_blank" rel="noopener noreferrer">
                      {data.title}
                    </a>
                  ) : (
                    data.title
                  )}
                </h5>
                <p className="service_desc mb-1">
                  <em>{data.role}</em>
                </p>
                <p className="service_desc">{data.description}</p>
              </div>
            ))}
          </Col>
        </Row>

        <Row className="sec_sp">
          <Col lg="5">
            <h3 className="color_sec py-4">Media Appearances</h3>
          </Col>
          <Col lg="7">
            {media.map((item, i) => (
              <div className="publication-item mb-3" key={i}>
                <h5>
                  <a href={item.link} target="_blank" rel="noopener noreferrer">
                    {item.title}
                  </a>
                </h5>
                <p>
                  {item.outlet}, {item.date}
                </p>
              </div>
            ))}
          </Col>
        </Row>
      </Container>
    </HelmetProvider>
  );
};

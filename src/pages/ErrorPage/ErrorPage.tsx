import React from "react";
import { useTranslation } from "react-i18next";

import { Container, Grid } from "components/styled";
import {
  Error404,
  ErrorImgWrapper,
  ErrorPageContent,
  ErrorPageNotFound,
} from "./styled";

import cup from "assets/img/two_cups.png";

interface ErrorPageProps {
  inDevelopment?: boolean;
}

const ErrorPage: React.FC<ErrorPageProps> = ({ inDevelopment }) => {
  const { t } = useTranslation();

  return (
    <Container>
      <ErrorPageContent gap={0} direction="column">
        <ErrorImgWrapper>
          <img height="100%" src={cup} alt="cup" />
        </ErrorImgWrapper>
        <Grid gap={0}>
          <Error404>
            {inDevelopment ? (
              <div>
                Coming <span>soon</span>
              </div>
            ) : (
              <div>
                4<span>0</span>4
              </div>
            )}
          </Error404>
          {!inDevelopment && (
            <ErrorPageNotFound>{t("common.pageNotFound")}</ErrorPageNotFound>
          )}
        </Grid>
      </ErrorPageContent>
    </Container>
  );
};

export default ErrorPage;

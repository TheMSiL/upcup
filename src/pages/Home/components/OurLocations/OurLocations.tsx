import React, { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";

import { Container, Flex, Grid } from "components/styled";
import { DrinksMenuTitle } from "../DrinksMenu/styled";
import {
  ChooseDistrict,
  ChooseDistrictLine,
  ChooseDistrictSelect,
  ChooseDistrictSelectList,
  ChooseDistrictSelectWrapper,
  OurLocationsDescription,
  OurLocationsWrapper,
} from "./styled";

import ArrowRightSvg from "assets/svg/ArrowRightSvg";
import { handleStopPropagation } from "services/helpers";
import useMediaQuery from "services/hooks/useMediaQuery";

const districts = [
  "Northern",
  "Haifa",
  "Central",
  "Tel Aviv",
  "Jerusalem",
  "South",
  "Judea and Samaria",
];

const OurLocations: React.FC = () => {
  const { t } = useTranslation();

  const [showDropdown, setShowDropdown] = useState(false);
  const [activeDistrict, setActiveDistrict] = useState<string>(
    t("pages.home.yourArea")
  );
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isDesktop = useMediaQuery("(max-width: 1300px)");
  const isTablet = useMediaQuery("(max-width: 900px)");

  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  const handleDistrictSelect = (district: string) => () => {
    setActiveDistrict(district);
    setShowDropdown(false);
  };

  useEffect(() => {
    if (!showDropdown) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showDropdown]);

  return (
    <OurLocationsWrapper>
      <Container>
        <Grid columns={isTablet ? 1 : 2} gap={isTablet ? 180 : 20}>
          <Grid gap={isDesktop ? 40 : 60}>
            <Grid>
              <DrinksMenuTitle>{t("pages.home.ourLocations")}</DrinksMenuTitle>
              <OurLocationsDescription>
                {t("pages.home.selectTheArea")}
              </OurLocationsDescription>
            </Grid>
            {isTablet && (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54112.00096647534!2d34.81319944173401!3d32.04218979497778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151d490f98a10897%3A0x5e0ee372ee247d83!2z15DXpNen15DXpCBVcEN1cA!5e0!3m2!1suk!2sua!4v1748952006422!5m2!1suk!2sua"
                width="100%"
                height="450px"
                loading="lazy"
                style={{ border: 0, borderRadius: "20px" }}
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            )}

            <Grid gap={6}>
              <ChooseDistrict>{t("pages.home.selectArea")}</ChooseDistrict>
              <ChooseDistrictSelectWrapper
                onClick={toggleDropdown}
                ref={wrapperRef}
              >
                <ChooseDistrictSelect isActive={showDropdown}>
                  <Flex>
                    {activeDistrict} <ArrowRightSvg />
                  </Flex>
                  <ChooseDistrictLine isActive={showDropdown} />
                </ChooseDistrictSelect>
                {showDropdown && (
                  <ChooseDistrictSelectList onClick={handleStopPropagation}>
                    {districts.map((district) => (
                      <li
                        key={district}
                        onClick={handleDistrictSelect(district)}
                      >
                        {district}
                      </li>
                    ))}
                  </ChooseDistrictSelectList>
                )}
              </ChooseDistrictSelectWrapper>
            </Grid>
          </Grid>

          {!isTablet && (
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54112.00096647534!2d34.81319944173401!3d32.04218979497778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x151d490f98a10897%3A0x5e0ee372ee247d83!2z15DXpNen15DXpCBVcEN1cA!5e0!3m2!1suk!2sua!4v1748952006422!5m2!1suk!2sua"
              width="100%"
              height="450px"
              loading="lazy"
              style={{ border: 0, borderRadius: "20px" }}
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          )}
        </Grid>
      </Container>
    </OurLocationsWrapper>
  );
};

export default OurLocations;

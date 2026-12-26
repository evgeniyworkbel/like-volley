import {
  DefaultMarkerProps,
  getBounds,
  LngLatBounds,
  YMapLocationRequest,
  ZoomRange,
} from "@/shared/lib";
import { CompanyCities } from "./types";

export const locationsZoomRange: ZoomRange = { min: 11, max: 13 };

export const restrictArea: Record<CompanyCities, LngLatBounds> = {
  minsk: [
    // [27.425, 53.868232],
    // [27.656802, 53.925534],
    [27.4, 53.832],
    [27.7, 53.97],
  ],
  brest: [
    // [23.69276, 52.089197],
    // [23.773761, 52.105637],
    // @todo определить для Бреста рестрикт эрию
    [23.69276, 52.089197],
    [23.773761, 52.105637],
  ],
};

// @todo: определиться надо ли (либо xерез bounds делать)
export const locationsCenters: Record<CompanyCities, YMapLocationRequest> = {
  minsk: { center: [27.580094, 53.905741], zoom: 13 },
  brest: { center: [23.733261, 52.097418], zoom: 13 },
};

const initialMarkerProps: Pick<DefaultMarkerProps, "size" | "color" | "iconName"> = {
  size: "normal",
  color: "darkblue",
  iconName: "fallback",
};

export const locationsMarkers: Record<CompanyCities, Array<DefaultMarkerProps>> = {
  minsk: [
    {
      ...initialMarkerProps,
      id: "m1",
      title: "ул. Столетова, 1",
      coordinates: [27.62077, 53.907673],
      redirectLink: "https://yandex.by/maps/-/CLCIrR6n",
    },
    {
      ...initialMarkerProps,
      id: "m2",
      title: "ул. Пинская, 18",
      coordinates: [27.516673, 53.904119],
      redirectLink: "https://yandex.by/maps/-/CLCIvEmM",
    },
    {
      ...initialMarkerProps,
      id: "m3",
      title: "пр. Партизанский, 117А",
      coordinates: [27.656802, 53.868232],
      redirectLink: "https://yandex.by/maps/-/CLCYAM1V",
    },
    {
      ...initialMarkerProps,
      id: "m4",
      title: "ул. Каменногорская, 70",
      coordinates: [27.425, 53.925534],
      redirectLink: "https://yandex.by/maps/-/CLCYNW6g",
    },
    {
      ...initialMarkerProps,
      id: "m5",
      title: "ул. Ванеева, 32",
      coordinates: [27.605498, 53.876993],
      redirectLink: "https://yandex.by/maps/-/CLCYRU01",
    },
    {
      ...initialMarkerProps,
      id: "m6",
      title: "ул. Сурганова, 2А/4, Песчаная дюна",
      coordinates: [27.609607, 53.918389],
      redirectLink: "https://yandex.ru/maps/-/CPSDAKYI",
    },
    {
      ...initialMarkerProps,
      id: "m7",
      title: "ул. Солтыса, 187/1 (технопарк)",
      coordinates: [27.644907, 53.902793],
      redirectLink: "https://yandex.by/maps/-/CXtkMFPz",
    },
    {
      ...initialMarkerProps,
      id: "m8",
      title: "ул. Саперов, 5, СК «Физкультурно-образовательный комплекс» АТЛАНТ",
      coordinates: [27.516313, 53.923238],
      redirectLink: "https://yandex.ru/maps/-/CXUvjN9n",
    },
    {
      ...initialMarkerProps,
      id: "m9",
      title:
        "ул. Рабкоровская, 17/2, УО «Белорусский государственный университет культуры и искусств»",
      coordinates: [27.542895, 53.887496],
      redirectLink: "https://yandex.ru/maps/-/CXUvzZpT",
    },
    {
      ...initialMarkerProps,
      id: "m10",
      title: "ул. Филимонова, 55/1, Республиканское государственное училище олимпийского резерва",
      coordinates: [27.635637, 53.924574],
      redirectLink: "https://yandex.ru/maps/-/CXUzEEjM",
    },
    {
      ...initialMarkerProps,
      id: "m11",
      title: "пр-т Независимости, 99, БГАТУ",
      coordinates: [27.622395, 53.927289],
      // todo: добавить ссылку после того как Денис добавит филиал
      redirectLink: "https://yandex.by/maps/-/CXtkYLmJ",
    },
    {
      ...initialMarkerProps,
      id: "m12",
      title: "ул. Натуралистов, 10, БГАТУ",
      coordinates: [27.618146, 53.928328],
      // todo: добавить ссылку после того как Денис добавит филиал
      redirectLink: "https://yandex.by/maps/-/CXtk4FJA",
    },
  ],
  brest: [
    {
      ...initialMarkerProps,
      id: "b1",
      title: "ул. Дзержинского, 46",
      coordinates: [23.695943, 52.089197],
      redirectLink: "https://yandex.by/maps/-/CLCMfJ~g",
    },
    {
      ...initialMarkerProps,
      id: "b2",
      title: "ул. Мицкевича, 41",
      coordinates: [23.69276, 52.098805],
      redirectLink: "https://yandex.by/maps/-/CLCMfKml",
    },
    {
      ...initialMarkerProps,
      id: "b3",
      title: "ул. Московская, 348/3",
      coordinates: [23.773761, 52.105637],
      redirectLink: "https://yandex.by/maps/-/CLCMjE81",
    },
    {
      ...initialMarkerProps,
      id: "b4",
      title: "пр. Машерова, 33 (СШ №13)",
      coordinates: [23.699837, 52.086615],
      redirectLink: "https://yandex.by/maps/-/CXtg7P9o",
    },
  ],
};

const locationsCoordinates: Record<CompanyCities, Array<DefaultMarkerProps["coordinates"]>> = {
  minsk: locationsMarkers.minsk.map((item) => item.coordinates),
  brest: locationsMarkers.brest.map((item) => item.coordinates),
};

export const locationsBounds: Record<CompanyCities, LngLatBounds> = {
  minsk: getBounds(locationsCoordinates.minsk),
  brest: getBounds(locationsCoordinates.brest),
};

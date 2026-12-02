import { Route } from "next";
import { LinkProps } from "next/link";

export type LinkHref = LinkProps<Route>["href"];

export type IconProps = Pick<
  React.SVGAttributes<SVGElement>,
  "className" | "width" | "height" | "onClick"
>;

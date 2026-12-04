import React from "react";
import { Global } from "./styles";

const Layout = ({ children }) => (
  <>
    <Global />
    {children}
  </>
);

export default Layout;

import type React from "react";

const ProtectedRoute = ({
  children,
  allowedRoles = [],
}: {
  children: React.ReactNode;
  allowedRoles: string[];
}) => {
  console.log(allowedRoles);

  return <>{children}</>;
};

export default ProtectedRoute;

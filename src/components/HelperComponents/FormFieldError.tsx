import React from "react";

function FormFieldError({
  error,
  className,
}: {
  error: string | undefined;
  className?: string;
}) {
  return (
    <>
      {error && (
        <p
          className={className}
          style={{
            marginLeft: "15px",
            fontWeight: "600",
            color: "rgb(195, 43, 43)",
            transition: "all 1s ease-in",
          }}
        >
          {error}
        </p>
      )}
    </>
  );
}

export default FormFieldError;

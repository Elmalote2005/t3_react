import { Box } from "@mui/material";

const OptimizedImage = ({ src, alt, width = "100%", height = "auto", borderRadius = "8px", sx = {} }) => {
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      loading="lazy"
      width={width}
      height={height}
      sx={{
        borderRadius,
        objectFit: "cover",
        ...sx
      }}
    />
  );
};

export default OptimizedImage;

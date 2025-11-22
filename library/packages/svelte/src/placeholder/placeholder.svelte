<script context="module" lang="ts">
  export interface PlaceholderProps {
    width?: string;
    height?: string;
    text?: string;
  }
</script>

<script lang="ts">
  export let width: PlaceholderProps["width"] = undefined;
  export let height: PlaceholderProps["height"] = undefined;
  export let text: PlaceholderProps["text"] = undefined;
  function stringifyStyles(stylesObj) {
    let styles = "";
    for (let key in stylesObj) {
      const dashedKey = key.replace(/[A-Z]/g, function (match) {
        return "-" + match.toLowerCase();
      });
      styles += dashedKey + ":" + stylesObj[key] + ";";
    }
    return styles;
  }
</script>

<div
  style={stringifyStyles({
    width: width || "100%",
    height: height || "100px",
    backgroundColor: "#e2e2e2",
    border: "1px dashed #999",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#666",
    fontSize: "0.875rem",
    fontWeight: "500",
  })}
>
  {text || "Image"}
</div>
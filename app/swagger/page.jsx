import SwaggerClient from "./SwaggerClient";
export default function SwaggerPage() {
  return <div>
      <SwaggerClient url="/openapi.json" />
    </div>;
}
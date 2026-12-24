import fs from "node:fs";
import path from "node:path";
import { parse } from "@babel/parser";

const root = process.cwd();

const appDir = fs.existsSync(path.join(root, "src/app"))
  ? path.join(root, "src/app")
  : path.join(root, "app");

const apiDir = path.join(appDir, "api");
const outputDir = path.join(root, "public");

const methods = [
  "GET",
  "POST",
  "PUT",
  "PATCH",
  "DELETE",
  "HEAD",
  "OPTIONS",
];

function getFiles(dir) {
  if (!fs.existsSync(dir)) return [];

  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      return getFiles(fullPath);
    }

    if (/^route\.(js|jsx|ts|tsx)$/.test(entry.name)) {
      return [fullPath];
    }

    return [];
  });
}

function getExportedMethods(source, file) {
  const ast = parse(source, {
    sourceType: "unambiguous",
    plugins: ["jsx", "typescript"],
  });

  const found = new Set();

  for (const node of ast.program.body) {
    if (node.type !== "ExportNamedDeclaration") continue;

    const declaration = node.declaration;

    if (declaration?.type === "FunctionDeclaration") {
      const name = declaration.id?.name;

      if (methods.includes(name)) found.add(name);
    }

    if (declaration?.type === "VariableDeclaration") {
      for (const item of declaration.declarations) {
        const name = item.id?.name;

        if (methods.includes(name)) found.add(name);
      }
    }

    for (const specifier of node.specifiers || []) {
      const name = specifier.exported?.name;

      if (methods.includes(name)) found.add(name);
    }
  }

  return [...found];
}

function getApiPath(file) {
  const relative = path.relative(apiDir, file);

  let route = relative.replace(
    /[/\\]route\.(js|jsx|ts|tsx)$/,
    ""
  );

  route = route
    .split(path.sep)
    .filter((part) => !/^\(.*\)$/.test(part))
    .map((part) => {
      const optional = part.match(/^\[\[\.\.\.(.+)\]\]$/);
      const catchAll = part.match(/^\[\.\.\.(.+)\]$/);
      const dynamic = part.match(/^\[(.+)\]$/);

      if (optional) return `{${optional[1]}}`;
      if (catchAll) return `{${catchAll[1]}}`;
      if (dynamic) return `{${dynamic[1]}}`;

      return part;
    })
    .join("/");

  return route ? `/api/${route}` : "/api";
}

const paths = {};

for (const file of getFiles(apiDir)) {
  const source = fs.readFileSync(file, "utf8");
  const detectedMethods = getExportedMethods(source, file);
  const apiPath = getApiPath(file);

  for (const method of detectedMethods) {
    const pathParameters = [
      ...apiPath.matchAll(/\{([^}]+)\}/g),
    ].map((match) => ({
      name: match[1],
      in: "path",
      required: true,
      schema: { type: "string" },
    }));

    paths[apiPath] ??= {};

    paths[apiPath][method.toLowerCase()] = {
      summary: `${method} ${apiPath}`,
      description: `Automatically discovered from ${path.relative(root, file)}`,
      ...(pathParameters.length
        ? { parameters: pathParameters }
        : {}),
      ...(["POST", "PUT", "PATCH"].includes(method)
        ? {
            requestBody: {
              required: false,
              content: {
                "application/json": {
                  schema: {
                    type: "object",
                    additionalProperties: true,
                  },
                },
              },
            },
          }
        : {}),
      responses: {
        "200": {
          description: "Successful response",
        },
        "400": {
          description: "Bad request",
        },
        "500": {
          description: "Internal server error",
        },
      },
    };
  }
}

const openapi = {
  openapi: "3.0.0",
  info: {
    title: "My Next.js API",
    version: "1.0.0",
    description: "Automatically generated API documentation",
  },
  servers: [
    {
      url: process.env.API_BASE_URL || "http://localhost:3000",
    },
  ],
  paths,
};

fs.mkdirSync(outputDir, { recursive: true });

fs.writeFileSync(
  path.join(outputDir, "openapi.json"),
  JSON.stringify(openapi, null, 2)
);

console.log("OpenAPI documentation generated!");
console.log("Detected API endpoints:", Object.keys(paths).length);
import path from "node:path";
import HtmlWebpackPlugin from "html-webpack-plugin";
import { watch } from "node:fs";

import Dotenv from "dotenv-webpack";


export default {
  mode: "development",
  entry: "./src/index.js",
  output: {
    filename: "bundle.js",
    path: path.resolve(import.meta.dirname, "dist"),
    clean: true,
  },
  devtool: "eval-source-map",
  devServer: {
    static: {
      directory: path.resolve(import.meta.dirname, "src"),
      watch: true,
    },
    port: 8080,
    open: true,
    hot: false,
    liveReload: true,
    watchFiles: {
    paths: ["src/**/*"],
    options: {
      usePolling: true,
    },
  },
},
  module: {
    rules: [
      {
        test: /\.(png|svg|jpg|jpeg|gif)$/i,
        type: "asset/resource",
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.html$/i,
        loader: 'html-loader',
      }
    ],
  },
  plugins: [

    new Dotenv(),
    new HtmlWebpackPlugin({
      template: "./src/templates/index.html",
      filename: "index.html",
    }),
  ],
};
// models/Theme.ts
import mongoose, { Schema, Document } from "mongoose";

export interface ITheme extends Document {
  name: string;
  description: string;
  stylesheet: {
    colors: {
      primary: string;
      secondary: string;
      accent: string;
      background: string;
      text: string;
      light?: string;
      dark?: string;
      success?: string;
      warning?: string;
      danger?: string;
    };
    fonts: {
      primary: {
        family: string;
        category: string;
        weights: number[];
      };
      secondary: {
        family: string;
        category: string;
        weights: number[];
      };
      accent?: {
        family: string;
        category: string;
        weights: number[];
      };
    };
    spacing?: {
      unit: string;
      scale: number[];
    };
    borderRadius?: {
      small: string;
      medium: string;
      large: string;
    };
  };
  industry: string[];
  createdAt: Date;
  updatedAt: Date;
}

const ThemeSchema = new Schema<ITheme>(
  {
    name: {
      type: String,
      required: [true, "Theme name is required"],
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    stylesheet: {
      colors: {
        primary: { type: String, required: true },
        secondary: { type: String, required: true },
        accent: { type: String, required: true },
        background: { type: String, required: true },
        text: { type: String, required: true },
        light: { type: String, default: "#f8f9fa" },
        dark: { type: String, default: "#343a40" },
        success: { type: String, default: "#28a745" },
        warning: { type: String, default: "#ffc107" },
        danger: { type: String, default: "#dc3545" },
      },
      fonts: {
        primary: {
          family: { type: String, required: true },
          category: { type: String, required: true },
          weights: [{ type: Number }],
        },
        secondary: {
          family: { type: String, required: true },
          category: { type: String, required: true },
          weights: [{ type: Number }],
        },
        accent: {
          family: String,
          category: String,
          weights: [{ type: Number }],
        },
      },
      spacing: {
        unit: { type: String, default: "8px" },
        scale: [{ type: Number }],
      },
      borderRadius: {
        small: { type: String, default: "4px" },
        medium: { type: String, default: "8px" },
        large: { type: String, default: "16px" },
      },
    },
    industry: {
      type: [String],
      required: true,
      validate: {
        validator: function (v: string[]) {
          return v.length > 0;
        },
        message: "At least one industry is required",
      },
    },
  },
  {
    timestamps: true,
  }
);

// Prevent model recompilation in development
export const Theme =
  mongoose.models.Theme || mongoose.model<ITheme>("Theme", ThemeSchema);

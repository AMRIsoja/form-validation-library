"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  custom: () => custom,
  customAsync: () => customAsync,
  email: () => email,
  maxLength: () => maxLength,
  minLength: () => minLength,
  regex: () => regex,
  required: () => required,
  string: () => string,
  validate: () => validate
});
module.exports = __toCommonJS(index_exports);

// src/core/resolveRules.ts
var resolveRules = (schema) => {
  if (Array.isArray(schema)) {
    return schema;
  }
  return schema.rules;
};

// src/core/validate.ts
var validate = async (schema, data, options = {}) => {
  const errors = {};
  const mode = options.mode ?? "all";
  for (const field in schema) {
    const fieldSchema = schema[field];
    if (!fieldSchema) continue;
    const fieldRules = resolveRules(fieldSchema);
    const fieldValue = data[field];
    const fieldErrors = [];
    for (const rule of fieldRules) {
      const result = await rule(fieldValue);
      if (!result.valid && result.message) {
        fieldErrors.push(result.message);
        if (mode === "first") {
          break;
        }
      }
    }
    if (fieldErrors.length > 0) {
      errors[field] = fieldErrors;
    }
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors
  };
};

// src/utils/isEmpty.ts
var isEmpty = (value) => {
  return value === null || value === void 0 || value === "";
};

// src/rules/required.ts
var required = (message = "This field is required") => {
  return (value) => ({
    valid: !isEmpty(value),
    message: isEmpty(value) ? message : void 0
  });
};

// src/rules/minLength.ts
var minLength = (min, message) => {
  return (value) => {
    const str = String(value ?? "");
    return {
      valid: str.length >= min,
      message: str.length < min ? message || `Minimum length is ${min}` : void 0
    };
  };
};

// src/rules/maxLength.ts
var maxLength = (max, message) => {
  return (value) => {
    const str = String(value ?? "");
    return {
      valid: str.length <= max,
      message: str.length > max ? message || `Maximum length is ${max}` : void 0
    };
  };
};

// src/rules/email.ts
var EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var email = (message = "Invalid email address") => {
  return (value) => {
    const str = String(value ?? "");
    return {
      valid: EMAIL_REGEX.test(str),
      message: !EMAIL_REGEX.test(str) ? message : void 0
    };
  };
};

// src/rules/regex.ts
var regex = (pattern, message = "Invalid format") => {
  return (value) => {
    const str = String(value ?? "");
    return {
      valid: pattern.test(str),
      message: !pattern.test(str) ? message : void 0
    };
  };
};

// src/rules/custom.ts
var custom = (validator) => {
  return validator;
};

// src/rules/customAsync.ts
var customAsync = (validator) => {
  return async (value) => {
    return await validator(value);
  };
};

// src/schema/stringSchema.ts
var string = () => {
  const rules = [];
  const api = {
    _type: "string",
    rules,
    required: () => {
      rules.push(required());
      return api;
    },
    min: (n) => {
      rules.push(minLength(n));
      return api;
    },
    max: (n) => {
      rules.push(maxLength(n));
      return api;
    },
    email: () => {
      rules.push(email());
      return api;
    },
    optional: () => {
      return api;
    }
  };
  return api;
};
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  custom,
  customAsync,
  email,
  maxLength,
  minLength,
  regex,
  required,
  string,
  validate
});

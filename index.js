import {createRequire as makeRequire} from "node:module";import {fileURLToPath as filePath} from "node:url";const require=makeRequire(import.meta.url),__dirname=filePath(new URL(".",import.meta.url)),__filename=filePath(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __require = /* @__PURE__ */ ((x2) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x2, {
  get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
}) : x2)(function(x2) {
  if (typeof require !== "undefined") return require.apply(this, arguments);
  throw Error('Dynamic require of "' + x2 + '" is not supported');
});
var __commonJS = (cb, mod) => function __require2() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key2 of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key2) && key2 !== except)
        __defProp(to, key2, { get: () => from[key2], enumerable: !(desc = __getOwnPropDesc(from, key2)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/xmlchars/xml/1.0/ed5.js
var require_ed5 = __commonJS({
  "node_modules/xmlchars/xml/1.0/ed5.js"(exports) {
    "use strict";
    /**
     * Character classes and associated utilities for the 5th edition of XML 1.0.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CHAR = "	\n\r -퟿-�𐀀-􏿿";
    exports.S = " 	\r\n";
    exports.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";
    exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀";
    exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
    exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
    exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
    exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
    exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
    exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    exports.S_LIST = [SPACE, NL, CR, TAB];
    function isChar(c) {
      return c >= SPACE && c <= 55295 || c === NL || c === CR || c === TAB || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports.isChar = isChar;
    function isS(c) {
      return c === SPACE || c === NL || c === CR || c === TAB;
    }
    exports.isS = isS;
    function isNameStartChar(c) {
      return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports.isNameStartChar = isNameStartChar;
    function isNameChar(c) {
      return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
    }
    exports.isNameChar = isNameChar;
  }
});

// node_modules/xmlchars/xml/1.1/ed2.js
var require_ed2 = __commonJS({
  "node_modules/xmlchars/xml/1.1/ed2.js"(exports) {
    "use strict";
    /**
     * Character classes and associated utilities for the 2nd edition of XML 1.1.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.CHAR = "-퟿-�𐀀-􏿿";
    exports.RESTRICTED_CHAR = "-\b\v\f---";
    exports.S = " 	\r\n";
    exports.NAME_START_CHAR = ":A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";
    exports.NAME_CHAR = "-" + exports.NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀";
    exports.CHAR_RE = new RegExp("^[" + exports.CHAR + "]$", "u");
    exports.RESTRICTED_CHAR_RE = new RegExp("^[" + exports.RESTRICTED_CHAR + "]$", "u");
    exports.S_RE = new RegExp("^[" + exports.S + "]+$", "u");
    exports.NAME_START_CHAR_RE = new RegExp("^[" + exports.NAME_START_CHAR + "]$", "u");
    exports.NAME_CHAR_RE = new RegExp("^[" + exports.NAME_CHAR + "]$", "u");
    exports.NAME_RE = new RegExp("^[" + exports.NAME_START_CHAR + "][" + exports.NAME_CHAR + "]*$", "u");
    exports.NMTOKEN_RE = new RegExp("^[" + exports.NAME_CHAR + "]+$", "u");
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    exports.S_LIST = [SPACE, NL, CR, TAB];
    function isChar(c) {
      return c >= 1 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports.isChar = isChar;
    function isRestrictedChar(c) {
      return c >= 1 && c <= 8 || c === 11 || c === 12 || c >= 14 && c <= 31 || c >= 127 && c <= 132 || c >= 134 && c <= 159;
    }
    exports.isRestrictedChar = isRestrictedChar;
    function isCharAndNotRestricted(c) {
      return c === 9 || c === 10 || c === 13 || c > 31 && c < 127 || c === 133 || c > 159 && c <= 55295 || c >= 57344 && c <= 65533 || c >= 65536 && c <= 1114111;
    }
    exports.isCharAndNotRestricted = isCharAndNotRestricted;
    function isS(c) {
      return c === SPACE || c === NL || c === CR || c === TAB;
    }
    exports.isS = isS;
    function isNameStartChar(c) {
      return c >= 65 && c <= 90 || c >= 97 && c <= 122 || c === 58 || c === 95 || c === 8204 || c === 8205 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports.isNameStartChar = isNameStartChar;
    function isNameChar(c) {
      return isNameStartChar(c) || c >= 48 && c <= 57 || c === 45 || c === 46 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256;
    }
    exports.isNameChar = isNameChar;
  }
});

// node_modules/xmlchars/xmlns/1.0/ed3.js
var require_ed3 = __commonJS({
  "node_modules/xmlchars/xmlns/1.0/ed3.js"(exports) {
    "use strict";
    /**
     * Character class utilities for XML NS 1.0 edition 3.
     *
     * @author Louis-Dominique Dubeau
     * @license MIT
     * @copyright Louis-Dominique Dubeau
     */
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.NC_NAME_START_CHAR = "A-Z_a-zÀ-ÖØ-öø-˿Ͱ-ͽͿ-῿‌-‍⁰-↏Ⰰ-⿯、-퟿豈-﷏ﷰ-�𐀀-󯿿";
    exports.NC_NAME_CHAR = "-" + exports.NC_NAME_START_CHAR + ".0-9·̀-ͯ‿-⁀";
    exports.NC_NAME_START_CHAR_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "]$", "u");
    exports.NC_NAME_CHAR_RE = new RegExp("^[" + exports.NC_NAME_CHAR + "]$", "u");
    exports.NC_NAME_RE = new RegExp("^[" + exports.NC_NAME_START_CHAR + "][" + exports.NC_NAME_CHAR + "]*$", "u");
    function isNCNameStartChar(c) {
      return c >= 65 && c <= 90 || c === 95 || c >= 97 && c <= 122 || c >= 192 && c <= 214 || c >= 216 && c <= 246 || c >= 248 && c <= 767 || c >= 880 && c <= 893 || c >= 895 && c <= 8191 || c >= 8204 && c <= 8205 || c >= 8304 && c <= 8591 || c >= 11264 && c <= 12271 || c >= 12289 && c <= 55295 || c >= 63744 && c <= 64975 || c >= 65008 && c <= 65533 || c >= 65536 && c <= 983039;
    }
    exports.isNCNameStartChar = isNCNameStartChar;
    function isNCNameChar(c) {
      return isNCNameStartChar(c) || (c === 45 || c === 46 || c >= 48 && c <= 57 || c === 183 || c >= 768 && c <= 879 || c >= 8255 && c <= 8256);
    }
    exports.isNCNameChar = isNCNameChar;
  }
});

// node_modules/saxes/saxes.js
var require_saxes = __commonJS({
  "node_modules/saxes/saxes.js"(exports) {
    "use strict";
    Object.defineProperty(exports, "__esModule", { value: true });
    exports.SaxesParser = exports.EVENTS = void 0;
    var ed5 = require_ed5();
    var ed2 = require_ed2();
    var NSed3 = require_ed3();
    var isS = ed5.isS;
    var isChar10 = ed5.isChar;
    var isNameStartChar = ed5.isNameStartChar;
    var isNameChar = ed5.isNameChar;
    var S_LIST = ed5.S_LIST;
    var NAME_RE = ed5.NAME_RE;
    var isChar11 = ed2.isChar;
    var isNCNameStartChar = NSed3.isNCNameStartChar;
    var isNCNameChar = NSed3.isNCNameChar;
    var NC_NAME_RE = NSed3.NC_NAME_RE;
    var XML_NAMESPACE = "http://www.w3.org/XML/1998/namespace";
    var XMLNS_NAMESPACE = "http://www.w3.org/2000/xmlns/";
    var rootNS = {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
      __proto__: null,
      xml: XML_NAMESPACE,
      xmlns: XMLNS_NAMESPACE
    };
    var XML_ENTITIES = {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/no-unsafe-assignment
      __proto__: null,
      amp: "&",
      gt: ">",
      lt: "<",
      quot: '"',
      apos: "'"
    };
    var EOC = -1;
    var NL_LIKE = -2;
    var S_BEGIN = 0;
    var S_BEGIN_WHITESPACE = 1;
    var S_DOCTYPE = 2;
    var S_DOCTYPE_QUOTE = 3;
    var S_DTD = 4;
    var S_DTD_QUOTED = 5;
    var S_DTD_OPEN_WAKA = 6;
    var S_DTD_OPEN_WAKA_BANG = 7;
    var S_DTD_COMMENT = 8;
    var S_DTD_COMMENT_ENDING = 9;
    var S_DTD_COMMENT_ENDED = 10;
    var S_DTD_PI = 11;
    var S_DTD_PI_ENDING = 12;
    var S_TEXT = 13;
    var S_ENTITY = 14;
    var S_OPEN_WAKA = 15;
    var S_OPEN_WAKA_BANG = 16;
    var S_COMMENT = 17;
    var S_COMMENT_ENDING = 18;
    var S_COMMENT_ENDED = 19;
    var S_CDATA = 20;
    var S_CDATA_ENDING = 21;
    var S_CDATA_ENDING_2 = 22;
    var S_PI_FIRST_CHAR = 23;
    var S_PI_REST = 24;
    var S_PI_BODY = 25;
    var S_PI_ENDING = 26;
    var S_XML_DECL_NAME_START = 27;
    var S_XML_DECL_NAME = 28;
    var S_XML_DECL_EQ = 29;
    var S_XML_DECL_VALUE_START = 30;
    var S_XML_DECL_VALUE = 31;
    var S_XML_DECL_SEPARATOR = 32;
    var S_XML_DECL_ENDING = 33;
    var S_OPEN_TAG = 34;
    var S_OPEN_TAG_SLASH = 35;
    var S_ATTRIB = 36;
    var S_ATTRIB_NAME = 37;
    var S_ATTRIB_NAME_SAW_WHITE = 38;
    var S_ATTRIB_VALUE = 39;
    var S_ATTRIB_VALUE_QUOTED = 40;
    var S_ATTRIB_VALUE_CLOSED = 41;
    var S_ATTRIB_VALUE_UNQUOTED = 42;
    var S_CLOSE_TAG = 43;
    var S_CLOSE_TAG_SAW_WHITE = 44;
    var TAB = 9;
    var NL = 10;
    var CR = 13;
    var SPACE = 32;
    var BANG = 33;
    var DQUOTE = 34;
    var AMP = 38;
    var SQUOTE = 39;
    var MINUS = 45;
    var FORWARD_SLASH = 47;
    var SEMICOLON = 59;
    var LESS = 60;
    var EQUAL = 61;
    var GREATER = 62;
    var QUESTION = 63;
    var OPEN_BRACKET = 91;
    var CLOSE_BRACKET = 93;
    var NEL = 133;
    var LS = 8232;
    var isQuote = (c) => c === DQUOTE || c === SQUOTE;
    var QUOTES = [DQUOTE, SQUOTE];
    var DOCTYPE_TERMINATOR = [...QUOTES, OPEN_BRACKET, GREATER];
    var DTD_TERMINATOR = [...QUOTES, LESS, CLOSE_BRACKET];
    var XML_DECL_NAME_TERMINATOR = [EQUAL, QUESTION, ...S_LIST];
    var ATTRIB_VALUE_UNQUOTED_TERMINATOR = [...S_LIST, GREATER, AMP, LESS];
    function nsPairCheck(parser, prefix, uri) {
      switch (prefix) {
        case "xml":
          if (uri !== XML_NAMESPACE) {
            parser.fail(`xml prefix must be bound to ${XML_NAMESPACE}.`);
          }
          break;
        case "xmlns":
          if (uri !== XMLNS_NAMESPACE) {
            parser.fail(`xmlns prefix must be bound to ${XMLNS_NAMESPACE}.`);
          }
          break;
        default:
      }
      switch (uri) {
        case XMLNS_NAMESPACE:
          parser.fail(prefix === "" ? `the default namespace may not be set to ${uri}.` : `may not assign a prefix (even "xmlns") to the URI ${XMLNS_NAMESPACE}.`);
          break;
        case XML_NAMESPACE:
          switch (prefix) {
            case "xml":
              break;
            case "":
              parser.fail(`the default namespace may not be set to ${uri}.`);
              break;
            default:
              parser.fail("may not assign the xml namespace to another prefix.");
          }
          break;
        default:
      }
    }
    function nsMappingCheck(parser, mapping) {
      for (const local of Object.keys(mapping)) {
        nsPairCheck(parser, local, mapping[local]);
      }
    }
    var isNCName = (name2) => NC_NAME_RE.test(name2);
    var isName = (name2) => NAME_RE.test(name2);
    var FORBIDDEN_START = 0;
    var FORBIDDEN_BRACKET = 1;
    var FORBIDDEN_BRACKET_BRACKET = 2;
    exports.EVENTS = [
      "xmldecl",
      "text",
      "processinginstruction",
      "doctype",
      "comment",
      "opentagstart",
      "attribute",
      "opentag",
      "closetag",
      "cdata",
      "error",
      "end",
      "ready"
    ];
    var EVENT_NAME_TO_HANDLER_NAME = {
      xmldecl: "xmldeclHandler",
      text: "textHandler",
      processinginstruction: "piHandler",
      doctype: "doctypeHandler",
      comment: "commentHandler",
      opentagstart: "openTagStartHandler",
      attribute: "attributeHandler",
      opentag: "openTagHandler",
      closetag: "closeTagHandler",
      cdata: "cdataHandler",
      error: "errorHandler",
      end: "endHandler",
      ready: "readyHandler"
    };
    var SaxesParser2 = class {
      /**
       * @param opt The parser options.
       */
      constructor(opt) {
        this.opt = opt !== null && opt !== void 0 ? opt : {};
        this.fragmentOpt = !!this.opt.fragment;
        const xmlnsOpt = this.xmlnsOpt = !!this.opt.xmlns;
        this.trackPosition = this.opt.position !== false;
        this.fileName = this.opt.fileName;
        if (xmlnsOpt) {
          this.nameStartCheck = isNCNameStartChar;
          this.nameCheck = isNCNameChar;
          this.isName = isNCName;
          this.processAttribs = this.processAttribsNS;
          this.pushAttrib = this.pushAttribNS;
          this.ns = Object.assign({ __proto__: null }, rootNS);
          const additional = this.opt.additionalNamespaces;
          if (additional != null) {
            nsMappingCheck(this, additional);
            Object.assign(this.ns, additional);
          }
        } else {
          this.nameStartCheck = isNameStartChar;
          this.nameCheck = isNameChar;
          this.isName = isName;
          this.processAttribs = this.processAttribsPlain;
          this.pushAttrib = this.pushAttribPlain;
        }
        this.stateTable = [
          /* eslint-disable @typescript-eslint/unbound-method */
          this.sBegin,
          this.sBeginWhitespace,
          this.sDoctype,
          this.sDoctypeQuote,
          this.sDTD,
          this.sDTDQuoted,
          this.sDTDOpenWaka,
          this.sDTDOpenWakaBang,
          this.sDTDComment,
          this.sDTDCommentEnding,
          this.sDTDCommentEnded,
          this.sDTDPI,
          this.sDTDPIEnding,
          this.sText,
          this.sEntity,
          this.sOpenWaka,
          this.sOpenWakaBang,
          this.sComment,
          this.sCommentEnding,
          this.sCommentEnded,
          this.sCData,
          this.sCDataEnding,
          this.sCDataEnding2,
          this.sPIFirstChar,
          this.sPIRest,
          this.sPIBody,
          this.sPIEnding,
          this.sXMLDeclNameStart,
          this.sXMLDeclName,
          this.sXMLDeclEq,
          this.sXMLDeclValueStart,
          this.sXMLDeclValue,
          this.sXMLDeclSeparator,
          this.sXMLDeclEnding,
          this.sOpenTag,
          this.sOpenTagSlash,
          this.sAttrib,
          this.sAttribName,
          this.sAttribNameSawWhite,
          this.sAttribValue,
          this.sAttribValueQuoted,
          this.sAttribValueClosed,
          this.sAttribValueUnquoted,
          this.sCloseTag,
          this.sCloseTagSawWhite
          /* eslint-enable @typescript-eslint/unbound-method */
        ];
        this._init();
      }
      /**
       * Indicates whether or not the parser is closed. If ``true``, wait for
       * the ``ready`` event to write again.
       */
      get closed() {
        return this._closed;
      }
      _init() {
        var _a2;
        this.openWakaBang = "";
        this.text = "";
        this.name = "";
        this.piTarget = "";
        this.entity = "";
        this.q = null;
        this.tags = [];
        this.tag = null;
        this.topNS = null;
        this.chunk = "";
        this.chunkPosition = 0;
        this.i = 0;
        this.prevI = 0;
        this.carriedFromPrevious = void 0;
        this.forbiddenState = FORBIDDEN_START;
        this.attribList = [];
        const { fragmentOpt } = this;
        this.state = fragmentOpt ? S_TEXT : S_BEGIN;
        this.reportedTextBeforeRoot = this.reportedTextAfterRoot = this.closedRoot = this.sawRoot = fragmentOpt;
        this.xmlDeclPossible = !fragmentOpt;
        this.xmlDeclExpects = ["version"];
        this.entityReturnState = void 0;
        let { defaultXMLVersion } = this.opt;
        if (defaultXMLVersion === void 0) {
          if (this.opt.forceXMLVersion === true) {
            throw new Error("forceXMLVersion set but defaultXMLVersion is not set");
          }
          defaultXMLVersion = "1.0";
        }
        this.setXMLVersion(defaultXMLVersion);
        this.positionAtNewLine = 0;
        this.doctype = false;
        this._closed = false;
        this.xmlDecl = {
          version: void 0,
          encoding: void 0,
          standalone: void 0
        };
        this.line = 1;
        this.column = 0;
        this.ENTITIES = Object.create(XML_ENTITIES);
        (_a2 = this.readyHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this);
      }
      /**
       * The stream position the parser is currently looking at. This field is
       * zero-based.
       *
       * This field is not based on counting Unicode characters but is to be
       * interpreted as a plain index into a JavaScript string.
       */
      get position() {
        return this.chunkPosition + this.i;
      }
      /**
       * The column number of the next character to be read by the parser.  *
       * This field is zero-based. (The first column in a line is 0.)
       *
       * This field reports the index at which the next character would be in the
       * line if the line were represented as a JavaScript string.  Note that this
       * *can* be different to a count based on the number of *Unicode characters*
       * due to how JavaScript handles astral plane characters.
       *
       * See [[column]] for a number that corresponds to a count of Unicode
       * characters.
       */
      get columnIndex() {
        return this.position - this.positionAtNewLine;
      }
      /**
       * Set an event listener on an event. The parser supports one handler per
       * event type. If you try to set an event handler over an existing handler,
       * the old handler is silently overwritten.
       *
       * @param name The event to listen to.
       *
       * @param handler The handler to set.
       */
      on(name2, handler) {
        this[EVENT_NAME_TO_HANDLER_NAME[name2]] = handler;
      }
      /**
       * Unset an event handler.
       *
       * @parma name The event to stop listening to.
       */
      off(name2) {
        this[EVENT_NAME_TO_HANDLER_NAME[name2]] = void 0;
      }
      /**
       * Make an error object. The error object will have a message that contains
       * the ``fileName`` option passed at the creation of the parser. If position
       * tracking was turned on, it will also have line and column number
       * information.
       *
       * @param message The message describing the error to report.
       *
       * @returns An error object with a properly formatted message.
       */
      makeError(message) {
        var _a2;
        let msg = (_a2 = this.fileName) !== null && _a2 !== void 0 ? _a2 : "";
        if (this.trackPosition) {
          if (msg.length > 0) {
            msg += ":";
          }
          msg += `${this.line}:${this.column}`;
        }
        if (msg.length > 0) {
          msg += ": ";
        }
        return new Error(msg + message);
      }
      /**
       * Report a parsing error. This method is made public so that client code may
       * check for issues that are outside the scope of this project and can report
       * errors.
       *
       * @param message The error to report.
       *
       * @returns this
       */
      fail(message) {
        const err2 = this.makeError(message);
        const handler = this.errorHandler;
        if (handler === void 0) {
          throw err2;
        } else {
          handler(err2);
        }
        return this;
      }
      /**
       * Write a XML data to the parser.
       *
       * @param chunk The XML data to write.
       *
       * @returns this
       */
      // We do need object for the type here. Yes, it often causes problems
      // but not in this case.
      write(chunk) {
        if (this.closed) {
          return this.fail("cannot write after close; assign an onready handler.");
        }
        let end = false;
        if (chunk === null) {
          end = true;
          chunk = "";
        } else if (typeof chunk === "object") {
          chunk = chunk.toString();
        }
        if (this.carriedFromPrevious !== void 0) {
          chunk = `${this.carriedFromPrevious}${chunk}`;
          this.carriedFromPrevious = void 0;
        }
        let limit = chunk.length;
        const lastCode = chunk.charCodeAt(limit - 1);
        if (!end && // A trailing CR or surrogate must be carried over to the next
        // chunk.
        (lastCode === CR || lastCode >= 55296 && lastCode <= 56319)) {
          this.carriedFromPrevious = chunk[limit - 1];
          limit--;
          chunk = chunk.slice(0, limit);
        }
        const { stateTable } = this;
        this.chunk = chunk;
        this.i = 0;
        while (this.i < limit) {
          stateTable[this.state].call(this);
        }
        this.chunkPosition += limit;
        return end ? this.end() : this;
      }
      /**
       * Close the current stream. Perform final well-formedness checks and reset
       * the parser tstate.
       *
       * @returns this
       */
      close() {
        return this.write(null);
      }
      /**
       * Get a single code point out of the current chunk. This updates the current
       * position if we do position tracking.
       *
       * This is the algorithm to use for XML 1.0.
       *
       * @returns The character read.
       */
      getCode10() {
        const { chunk, i: i2 } = this;
        this.prevI = i2;
        this.i = i2 + 1;
        if (i2 >= chunk.length) {
          return EOC;
        }
        const code2 = chunk.charCodeAt(i2);
        this.column++;
        if (code2 < 55296) {
          if (code2 >= SPACE || code2 === TAB) {
            return code2;
          }
          switch (code2) {
            case NL:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL;
            case CR:
              if (chunk.charCodeAt(i2 + 1) === NL) {
                this.i = i2 + 2;
              }
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL_LIKE;
            default:
              this.fail("disallowed character.");
              return code2;
          }
        }
        if (code2 > 56319) {
          if (!(code2 >= 57344 && code2 <= 65533)) {
            this.fail("disallowed character.");
          }
          return code2;
        }
        const final = 65536 + (code2 - 55296) * 1024 + (chunk.charCodeAt(i2 + 1) - 56320);
        this.i = i2 + 2;
        if (final > 1114111) {
          this.fail("disallowed character.");
        }
        return final;
      }
      /**
       * Get a single code point out of the current chunk. This updates the current
       * position if we do position tracking.
       *
       * This is the algorithm to use for XML 1.1.
       *
       * @returns {number} The character read.
       */
      getCode11() {
        const { chunk, i: i2 } = this;
        this.prevI = i2;
        this.i = i2 + 1;
        if (i2 >= chunk.length) {
          return EOC;
        }
        const code2 = chunk.charCodeAt(i2);
        this.column++;
        if (code2 < 55296) {
          if (code2 > 31 && code2 < 127 || code2 > 159 && code2 !== LS || code2 === TAB) {
            return code2;
          }
          switch (code2) {
            case NL:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL;
            case CR: {
              const next = chunk.charCodeAt(i2 + 1);
              if (next === NL || next === NEL) {
                this.i = i2 + 2;
              }
            }
            /* yes, fall through */
            case NEL:
            // 0x85
            case LS:
              this.line++;
              this.column = 0;
              this.positionAtNewLine = this.position;
              return NL_LIKE;
            default:
              this.fail("disallowed character.");
              return code2;
          }
        }
        if (code2 > 56319) {
          if (!(code2 >= 57344 && code2 <= 65533)) {
            this.fail("disallowed character.");
          }
          return code2;
        }
        const final = 65536 + (code2 - 55296) * 1024 + (chunk.charCodeAt(i2 + 1) - 56320);
        this.i = i2 + 2;
        if (final > 1114111) {
          this.fail("disallowed character.");
        }
        return final;
      }
      /**
       * Like ``getCode`` but with the return value normalized so that ``NL`` is
       * returned for ``NL_LIKE``.
       */
      getCodeNorm() {
        const c = this.getCode();
        return c === NL_LIKE ? NL : c;
      }
      unget() {
        this.i = this.prevI;
        this.column--;
      }
      /**
       * Capture characters into a buffer until encountering one of a set of
       * characters.
       *
       * @param chars An array of codepoints. Encountering a character in the array
       * ends the capture. (``chars`` may safely contain ``NL``.)
       *
       * @return The character code that made the capture end, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      captureTo(chars) {
        let { i: start } = this;
        const { chunk } = this;
        while (true) {
          const c = this.getCode();
          const isNLLike = c === NL_LIKE;
          const final = isNLLike ? NL : c;
          if (final === EOC || chars.includes(final)) {
            this.text += chunk.slice(start, this.prevI);
            return final;
          }
          if (isNLLike) {
            this.text += `${chunk.slice(start, this.prevI)}
`;
            start = this.i;
          }
        }
      }
      /**
       * Capture characters into a buffer until encountering a character.
       *
       * @param char The codepoint that ends the capture. **NOTE ``char`` MAY NOT
       * CONTAIN ``NL``.** Passing ``NL`` will result in buggy behavior.
       *
       * @return ``true`` if we ran into the character. Otherwise, we ran into the
       * end of the current chunk.
       */
      captureToChar(char) {
        let { i: start } = this;
        const { chunk } = this;
        while (true) {
          let c = this.getCode();
          switch (c) {
            case NL_LIKE:
              this.text += `${chunk.slice(start, this.prevI)}
`;
              start = this.i;
              c = NL;
              break;
            case EOC:
              this.text += chunk.slice(start);
              return false;
            default:
          }
          if (c === char) {
            this.text += chunk.slice(start, this.prevI);
            return true;
          }
        }
      }
      /**
       * Capture characters that satisfy ``isNameChar`` into the ``name`` field of
       * this parser.
       *
       * @return The character code that made the test fail, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      captureNameChars() {
        const { chunk, i: start } = this;
        while (true) {
          const c = this.getCode();
          if (c === EOC) {
            this.name += chunk.slice(start);
            return EOC;
          }
          if (!isNameChar(c)) {
            this.name += chunk.slice(start, this.prevI);
            return c === NL_LIKE ? NL : c;
          }
        }
      }
      /**
       * Skip white spaces.
       *
       * @return The character that ended the skip, or ``EOC`` if we hit
       * the end of the chunk. The return value cannot be NL_LIKE: NL is returned
       * instead.
       */
      skipSpaces() {
        while (true) {
          const c = this.getCodeNorm();
          if (c === EOC || !isS(c)) {
            return c;
          }
        }
      }
      setXMLVersion(version) {
        this.currentXMLVersion = version;
        if (version === "1.0") {
          this.isChar = isChar10;
          this.getCode = this.getCode10;
        } else {
          this.isChar = isChar11;
          this.getCode = this.getCode11;
        }
      }
      // STATE ENGINE METHODS
      // This needs to be a state separate from S_BEGIN_WHITESPACE because we want
      // to be sure never to come back to this state later.
      sBegin() {
        if (this.chunk.charCodeAt(0) === 65279) {
          this.i++;
          this.column++;
        }
        this.state = S_BEGIN_WHITESPACE;
      }
      sBeginWhitespace() {
        const iBefore = this.i;
        const c = this.skipSpaces();
        if (this.prevI !== iBefore) {
          this.xmlDeclPossible = false;
        }
        switch (c) {
          case LESS:
            this.state = S_OPEN_WAKA;
            if (this.text.length !== 0) {
              throw new Error("no-empty text at start");
            }
            break;
          case EOC:
            break;
          default:
            this.unget();
            this.state = S_TEXT;
            this.xmlDeclPossible = false;
        }
      }
      sDoctype() {
        var _a2;
        const c = this.captureTo(DOCTYPE_TERMINATOR);
        switch (c) {
          case GREATER: {
            (_a2 = this.doctypeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
            this.text = "";
            this.state = S_TEXT;
            this.doctype = true;
            break;
          }
          case EOC:
            break;
          default:
            this.text += String.fromCodePoint(c);
            if (c === OPEN_BRACKET) {
              this.state = S_DTD;
            } else if (isQuote(c)) {
              this.state = S_DOCTYPE_QUOTE;
              this.q = c;
            }
        }
      }
      sDoctypeQuote() {
        const q = this.q;
        if (this.captureToChar(q)) {
          this.text += String.fromCodePoint(q);
          this.q = null;
          this.state = S_DOCTYPE;
        }
      }
      sDTD() {
        const c = this.captureTo(DTD_TERMINATOR);
        if (c === EOC) {
          return;
        }
        this.text += String.fromCodePoint(c);
        if (c === CLOSE_BRACKET) {
          this.state = S_DOCTYPE;
        } else if (c === LESS) {
          this.state = S_DTD_OPEN_WAKA;
        } else if (isQuote(c)) {
          this.state = S_DTD_QUOTED;
          this.q = c;
        }
      }
      sDTDQuoted() {
        const q = this.q;
        if (this.captureToChar(q)) {
          this.text += String.fromCodePoint(q);
          this.state = S_DTD;
          this.q = null;
        }
      }
      sDTDOpenWaka() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        switch (c) {
          case BANG:
            this.state = S_DTD_OPEN_WAKA_BANG;
            this.openWakaBang = "";
            break;
          case QUESTION:
            this.state = S_DTD_PI;
            break;
          default:
            this.state = S_DTD;
        }
      }
      sDTDOpenWakaBang() {
        const char = String.fromCodePoint(this.getCodeNorm());
        const owb = this.openWakaBang += char;
        this.text += char;
        if (owb !== "-") {
          this.state = owb === "--" ? S_DTD_COMMENT : S_DTD;
          this.openWakaBang = "";
        }
      }
      sDTDComment() {
        if (this.captureToChar(MINUS)) {
          this.text += "-";
          this.state = S_DTD_COMMENT_ENDING;
        }
      }
      sDTDCommentEnding() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        this.state = c === MINUS ? S_DTD_COMMENT_ENDED : S_DTD_COMMENT;
      }
      sDTDCommentEnded() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        if (c === GREATER) {
          this.state = S_DTD;
        } else {
          this.fail("malformed comment.");
          this.state = S_DTD_COMMENT;
        }
      }
      sDTDPI() {
        if (this.captureToChar(QUESTION)) {
          this.text += "?";
          this.state = S_DTD_PI_ENDING;
        }
      }
      sDTDPIEnding() {
        const c = this.getCodeNorm();
        this.text += String.fromCodePoint(c);
        if (c === GREATER) {
          this.state = S_DTD;
        }
      }
      sText() {
        if (this.tags.length !== 0) {
          this.handleTextInRoot();
        } else {
          this.handleTextOutsideRoot();
        }
      }
      sEntity() {
        let { i: start } = this;
        const { chunk } = this;
        loop:
          while (true) {
            switch (this.getCode()) {
              case NL_LIKE:
                this.entity += `${chunk.slice(start, this.prevI)}
`;
                start = this.i;
                break;
              case SEMICOLON: {
                const { entityReturnState } = this;
                const entity = this.entity + chunk.slice(start, this.prevI);
                this.state = entityReturnState;
                let parsed;
                if (entity === "") {
                  this.fail("empty entity name.");
                  parsed = "&;";
                } else {
                  parsed = this.parseEntity(entity);
                  this.entity = "";
                }
                if (entityReturnState !== S_TEXT || this.textHandler !== void 0) {
                  this.text += parsed;
                }
                break loop;
              }
              case EOC:
                this.entity += chunk.slice(start);
                break loop;
              default:
            }
          }
      }
      sOpenWaka() {
        const c = this.getCode();
        if (isNameStartChar(c)) {
          this.state = S_OPEN_TAG;
          this.unget();
          this.xmlDeclPossible = false;
        } else {
          switch (c) {
            case FORWARD_SLASH:
              this.state = S_CLOSE_TAG;
              this.xmlDeclPossible = false;
              break;
            case BANG:
              this.state = S_OPEN_WAKA_BANG;
              this.openWakaBang = "";
              this.xmlDeclPossible = false;
              break;
            case QUESTION:
              this.state = S_PI_FIRST_CHAR;
              break;
            default:
              this.fail("disallowed character in tag name");
              this.state = S_TEXT;
              this.xmlDeclPossible = false;
          }
        }
      }
      sOpenWakaBang() {
        this.openWakaBang += String.fromCodePoint(this.getCodeNorm());
        switch (this.openWakaBang) {
          case "[CDATA[":
            if (!this.sawRoot && !this.reportedTextBeforeRoot) {
              this.fail("text data outside of root node.");
              this.reportedTextBeforeRoot = true;
            }
            if (this.closedRoot && !this.reportedTextAfterRoot) {
              this.fail("text data outside of root node.");
              this.reportedTextAfterRoot = true;
            }
            this.state = S_CDATA;
            this.openWakaBang = "";
            break;
          case "--":
            this.state = S_COMMENT;
            this.openWakaBang = "";
            break;
          case "DOCTYPE":
            this.state = S_DOCTYPE;
            if (this.doctype || this.sawRoot) {
              this.fail("inappropriately located doctype declaration.");
            }
            this.openWakaBang = "";
            break;
          default:
            if (this.openWakaBang.length >= 7) {
              this.fail("incorrect syntax.");
            }
        }
      }
      sComment() {
        if (this.captureToChar(MINUS)) {
          this.state = S_COMMENT_ENDING;
        }
      }
      sCommentEnding() {
        var _a2;
        const c = this.getCodeNorm();
        if (c === MINUS) {
          this.state = S_COMMENT_ENDED;
          (_a2 = this.commentHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
          this.text = "";
        } else {
          this.text += `-${String.fromCodePoint(c)}`;
          this.state = S_COMMENT;
        }
      }
      sCommentEnded() {
        const c = this.getCodeNorm();
        if (c !== GREATER) {
          this.fail("malformed comment.");
          this.text += `--${String.fromCodePoint(c)}`;
          this.state = S_COMMENT;
        } else {
          this.state = S_TEXT;
        }
      }
      sCData() {
        if (this.captureToChar(CLOSE_BRACKET)) {
          this.state = S_CDATA_ENDING;
        }
      }
      sCDataEnding() {
        const c = this.getCodeNorm();
        if (c === CLOSE_BRACKET) {
          this.state = S_CDATA_ENDING_2;
        } else {
          this.text += `]${String.fromCodePoint(c)}`;
          this.state = S_CDATA;
        }
      }
      sCDataEnding2() {
        var _a2;
        const c = this.getCodeNorm();
        switch (c) {
          case GREATER: {
            (_a2 = this.cdataHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.text);
            this.text = "";
            this.state = S_TEXT;
            break;
          }
          case CLOSE_BRACKET:
            this.text += "]";
            break;
          default:
            this.text += `]]${String.fromCodePoint(c)}`;
            this.state = S_CDATA;
        }
      }
      // We need this separate state to check the first character fo the pi target
      // with this.nameStartCheck which allows less characters than this.nameCheck.
      sPIFirstChar() {
        const c = this.getCodeNorm();
        if (this.nameStartCheck(c)) {
          this.piTarget += String.fromCodePoint(c);
          this.state = S_PI_REST;
        } else if (c === QUESTION || isS(c)) {
          this.fail("processing instruction without a target.");
          this.state = c === QUESTION ? S_PI_ENDING : S_PI_BODY;
        } else {
          this.fail("disallowed character in processing instruction name.");
          this.piTarget += String.fromCodePoint(c);
          this.state = S_PI_REST;
        }
      }
      sPIRest() {
        const { chunk, i: start } = this;
        while (true) {
          const c = this.getCodeNorm();
          if (c === EOC) {
            this.piTarget += chunk.slice(start);
            return;
          }
          if (!this.nameCheck(c)) {
            this.piTarget += chunk.slice(start, this.prevI);
            const isQuestion = c === QUESTION;
            if (isQuestion || isS(c)) {
              if (this.piTarget === "xml") {
                if (!this.xmlDeclPossible) {
                  this.fail("an XML declaration must be at the start of the document.");
                }
                this.state = isQuestion ? S_XML_DECL_ENDING : S_XML_DECL_NAME_START;
              } else {
                this.state = isQuestion ? S_PI_ENDING : S_PI_BODY;
              }
            } else {
              this.fail("disallowed character in processing instruction name.");
              this.piTarget += String.fromCodePoint(c);
            }
            break;
          }
        }
      }
      sPIBody() {
        if (this.text.length === 0) {
          const c = this.getCodeNorm();
          if (c === QUESTION) {
            this.state = S_PI_ENDING;
          } else if (!isS(c)) {
            this.text = String.fromCodePoint(c);
          }
        } else if (this.captureToChar(QUESTION)) {
          this.state = S_PI_ENDING;
        }
      }
      sPIEnding() {
        var _a2;
        const c = this.getCodeNorm();
        if (c === GREATER) {
          const { piTarget } = this;
          if (piTarget.toLowerCase() === "xml") {
            this.fail("the XML declaration must appear at the start of the document.");
          }
          (_a2 = this.piHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, {
            target: piTarget,
            body: this.text
          });
          this.piTarget = this.text = "";
          this.state = S_TEXT;
        } else if (c === QUESTION) {
          this.text += "?";
        } else {
          this.text += `?${String.fromCodePoint(c)}`;
          this.state = S_PI_BODY;
        }
        this.xmlDeclPossible = false;
      }
      sXMLDeclNameStart() {
        const c = this.skipSpaces();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          return;
        }
        if (c !== EOC) {
          this.state = S_XML_DECL_NAME;
          this.name = String.fromCodePoint(c);
        }
      }
      sXMLDeclName() {
        const c = this.captureTo(XML_DECL_NAME_TERMINATOR);
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.name += this.text;
          this.text = "";
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (!(isS(c) || c === EQUAL)) {
          return;
        }
        this.name += this.text;
        this.text = "";
        if (!this.xmlDeclExpects.includes(this.name)) {
          switch (this.name.length) {
            case 0:
              this.fail("did not expect any more name/value pairs.");
              break;
            case 1:
              this.fail(`expected the name ${this.xmlDeclExpects[0]}.`);
              break;
            default:
              this.fail(`expected one of ${this.xmlDeclExpects.join(", ")}`);
          }
        }
        this.state = c === EQUAL ? S_XML_DECL_VALUE_START : S_XML_DECL_EQ;
      }
      sXMLDeclEq() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (isS(c)) {
          return;
        }
        if (c !== EQUAL) {
          this.fail("value required.");
        }
        this.state = S_XML_DECL_VALUE_START;
      }
      sXMLDeclValueStart() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (isS(c)) {
          return;
        }
        if (!isQuote(c)) {
          this.fail("value must be quoted.");
          this.q = SPACE;
        } else {
          this.q = c;
        }
        this.state = S_XML_DECL_VALUE;
      }
      sXMLDeclValue() {
        const c = this.captureTo([this.q, QUESTION]);
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          this.text = "";
          this.fail("XML declaration is incomplete.");
          return;
        }
        if (c === EOC) {
          return;
        }
        const value = this.text;
        this.text = "";
        switch (this.name) {
          case "version": {
            this.xmlDeclExpects = ["encoding", "standalone"];
            const version = value;
            this.xmlDecl.version = version;
            if (!/^1\.[0-9]+$/.test(version)) {
              this.fail("version number must match /^1\\.[0-9]+$/.");
            } else if (!this.opt.forceXMLVersion) {
              this.setXMLVersion(version);
            }
            break;
          }
          case "encoding":
            if (!/^[A-Za-z][A-Za-z0-9._-]*$/.test(value)) {
              this.fail("encoding value must match /^[A-Za-z0-9][A-Za-z0-9._-]*$/.");
            }
            this.xmlDeclExpects = ["standalone"];
            this.xmlDecl.encoding = value;
            break;
          case "standalone":
            if (value !== "yes" && value !== "no") {
              this.fail('standalone value must match "yes" or "no".');
            }
            this.xmlDeclExpects = [];
            this.xmlDecl.standalone = value;
            break;
          default:
        }
        this.name = "";
        this.state = S_XML_DECL_SEPARATOR;
      }
      sXMLDeclSeparator() {
        const c = this.getCodeNorm();
        if (c === QUESTION) {
          this.state = S_XML_DECL_ENDING;
          return;
        }
        if (!isS(c)) {
          this.fail("whitespace required.");
          this.unget();
        }
        this.state = S_XML_DECL_NAME_START;
      }
      sXMLDeclEnding() {
        var _a2;
        const c = this.getCodeNorm();
        if (c === GREATER) {
          if (this.piTarget !== "xml") {
            this.fail("processing instructions are not allowed before root.");
          } else if (this.name !== "version" && this.xmlDeclExpects.includes("version")) {
            this.fail("XML declaration must contain a version.");
          }
          (_a2 = this.xmldeclHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, this.xmlDecl);
          this.name = "";
          this.piTarget = this.text = "";
          this.state = S_TEXT;
        } else {
          this.fail("The character ? is disallowed anywhere in XML declarations.");
        }
        this.xmlDeclPossible = false;
      }
      sOpenTag() {
        var _a2;
        const c = this.captureNameChars();
        if (c === EOC) {
          return;
        }
        const tag = this.tag = {
          name: this.name,
          attributes: /* @__PURE__ */ Object.create(null)
        };
        this.name = "";
        if (this.xmlnsOpt) {
          this.topNS = tag.ns = /* @__PURE__ */ Object.create(null);
        }
        (_a2 = this.openTagStartHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
        this.sawRoot = true;
        if (!this.fragmentOpt && this.closedRoot) {
          this.fail("documents may contain only one root.");
        }
        switch (c) {
          case GREATER:
            this.openTag();
            break;
          case FORWARD_SLASH:
            this.state = S_OPEN_TAG_SLASH;
            break;
          default:
            if (!isS(c)) {
              this.fail("disallowed character in tag name.");
            }
            this.state = S_ATTRIB;
        }
      }
      sOpenTagSlash() {
        if (this.getCode() === GREATER) {
          this.openSelfClosingTag();
        } else {
          this.fail("forward-slash in opening tag not followed by >.");
          this.state = S_ATTRIB;
        }
      }
      sAttrib() {
        const c = this.skipSpaces();
        if (c === EOC) {
          return;
        }
        if (isNameStartChar(c)) {
          this.unget();
          this.state = S_ATTRIB_NAME;
        } else if (c === GREATER) {
          this.openTag();
        } else if (c === FORWARD_SLASH) {
          this.state = S_OPEN_TAG_SLASH;
        } else {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribName() {
        const c = this.captureNameChars();
        if (c === EQUAL) {
          this.state = S_ATTRIB_VALUE;
        } else if (isS(c)) {
          this.state = S_ATTRIB_NAME_SAW_WHITE;
        } else if (c === GREATER) {
          this.fail("attribute without value.");
          this.pushAttrib(this.name, this.name);
          this.name = this.text = "";
          this.openTag();
        } else if (c !== EOC) {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribNameSawWhite() {
        const c = this.skipSpaces();
        switch (c) {
          case EOC:
            return;
          case EQUAL:
            this.state = S_ATTRIB_VALUE;
            break;
          default:
            this.fail("attribute without value.");
            this.text = "";
            this.name = "";
            if (c === GREATER) {
              this.openTag();
            } else if (isNameStartChar(c)) {
              this.unget();
              this.state = S_ATTRIB_NAME;
            } else {
              this.fail("disallowed character in attribute name.");
              this.state = S_ATTRIB;
            }
        }
      }
      sAttribValue() {
        const c = this.getCodeNorm();
        if (isQuote(c)) {
          this.q = c;
          this.state = S_ATTRIB_VALUE_QUOTED;
        } else if (!isS(c)) {
          this.fail("unquoted attribute value.");
          this.state = S_ATTRIB_VALUE_UNQUOTED;
          this.unget();
        }
      }
      sAttribValueQuoted() {
        const { q, chunk } = this;
        let { i: start } = this;
        while (true) {
          switch (this.getCode()) {
            case q:
              this.pushAttrib(this.name, this.text + chunk.slice(start, this.prevI));
              this.name = this.text = "";
              this.q = null;
              this.state = S_ATTRIB_VALUE_CLOSED;
              return;
            case AMP:
              this.text += chunk.slice(start, this.prevI);
              this.state = S_ENTITY;
              this.entityReturnState = S_ATTRIB_VALUE_QUOTED;
              return;
            case NL:
            case NL_LIKE:
            case TAB:
              this.text += `${chunk.slice(start, this.prevI)} `;
              start = this.i;
              break;
            case LESS:
              this.text += chunk.slice(start, this.prevI);
              this.fail("disallowed character.");
              return;
            case EOC:
              this.text += chunk.slice(start);
              return;
            default:
          }
        }
      }
      sAttribValueClosed() {
        const c = this.getCodeNorm();
        if (isS(c)) {
          this.state = S_ATTRIB;
        } else if (c === GREATER) {
          this.openTag();
        } else if (c === FORWARD_SLASH) {
          this.state = S_OPEN_TAG_SLASH;
        } else if (isNameStartChar(c)) {
          this.fail("no whitespace between attributes.");
          this.unget();
          this.state = S_ATTRIB_NAME;
        } else {
          this.fail("disallowed character in attribute name.");
        }
      }
      sAttribValueUnquoted() {
        const c = this.captureTo(ATTRIB_VALUE_UNQUOTED_TERMINATOR);
        switch (c) {
          case AMP:
            this.state = S_ENTITY;
            this.entityReturnState = S_ATTRIB_VALUE_UNQUOTED;
            break;
          case LESS:
            this.fail("disallowed character.");
            break;
          case EOC:
            break;
          default:
            if (this.text.includes("]]>")) {
              this.fail('the string "]]>" is disallowed in char data.');
            }
            this.pushAttrib(this.name, this.text);
            this.name = this.text = "";
            if (c === GREATER) {
              this.openTag();
            } else {
              this.state = S_ATTRIB;
            }
        }
      }
      sCloseTag() {
        const c = this.captureNameChars();
        if (c === GREATER) {
          this.closeTag();
        } else if (isS(c)) {
          this.state = S_CLOSE_TAG_SAW_WHITE;
        } else if (c !== EOC) {
          this.fail("disallowed character in closing tag.");
        }
      }
      sCloseTagSawWhite() {
        switch (this.skipSpaces()) {
          case GREATER:
            this.closeTag();
            break;
          case EOC:
            break;
          default:
            this.fail("disallowed character in closing tag.");
        }
      }
      // END OF STATE ENGINE METHODS
      handleTextInRoot() {
        let { i: start, forbiddenState } = this;
        const { chunk, textHandler: handler } = this;
        scanLoop:
          while (true) {
            switch (this.getCode()) {
              case LESS: {
                this.state = S_OPEN_WAKA;
                if (handler !== void 0) {
                  const { text: text4 } = this;
                  const slice = chunk.slice(start, this.prevI);
                  if (text4.length !== 0) {
                    handler(text4 + slice);
                    this.text = "";
                  } else if (slice.length !== 0) {
                    handler(slice);
                  }
                }
                forbiddenState = FORBIDDEN_START;
                break scanLoop;
              }
              case AMP:
                this.state = S_ENTITY;
                this.entityReturnState = S_TEXT;
                if (handler !== void 0) {
                  this.text += chunk.slice(start, this.prevI);
                }
                forbiddenState = FORBIDDEN_START;
                break scanLoop;
              case CLOSE_BRACKET:
                switch (forbiddenState) {
                  case FORBIDDEN_START:
                    forbiddenState = FORBIDDEN_BRACKET;
                    break;
                  case FORBIDDEN_BRACKET:
                    forbiddenState = FORBIDDEN_BRACKET_BRACKET;
                    break;
                  case FORBIDDEN_BRACKET_BRACKET:
                    break;
                  default:
                    throw new Error("impossible state");
                }
                break;
              case GREATER:
                if (forbiddenState === FORBIDDEN_BRACKET_BRACKET) {
                  this.fail('the string "]]>" is disallowed in char data.');
                }
                forbiddenState = FORBIDDEN_START;
                break;
              case NL_LIKE:
                if (handler !== void 0) {
                  this.text += `${chunk.slice(start, this.prevI)}
`;
                }
                start = this.i;
                forbiddenState = FORBIDDEN_START;
                break;
              case EOC:
                if (handler !== void 0) {
                  this.text += chunk.slice(start);
                }
                break scanLoop;
              default:
                forbiddenState = FORBIDDEN_START;
            }
          }
        this.forbiddenState = forbiddenState;
      }
      handleTextOutsideRoot() {
        let { i: start } = this;
        const { chunk, textHandler: handler } = this;
        let nonSpace = false;
        outRootLoop:
          while (true) {
            const code2 = this.getCode();
            switch (code2) {
              case LESS: {
                this.state = S_OPEN_WAKA;
                if (handler !== void 0) {
                  const { text: text4 } = this;
                  const slice = chunk.slice(start, this.prevI);
                  if (text4.length !== 0) {
                    handler(text4 + slice);
                    this.text = "";
                  } else if (slice.length !== 0) {
                    handler(slice);
                  }
                }
                break outRootLoop;
              }
              case AMP:
                this.state = S_ENTITY;
                this.entityReturnState = S_TEXT;
                if (handler !== void 0) {
                  this.text += chunk.slice(start, this.prevI);
                }
                nonSpace = true;
                break outRootLoop;
              case NL_LIKE:
                if (handler !== void 0) {
                  this.text += `${chunk.slice(start, this.prevI)}
`;
                }
                start = this.i;
                break;
              case EOC:
                if (handler !== void 0) {
                  this.text += chunk.slice(start);
                }
                break outRootLoop;
              default:
                if (!isS(code2)) {
                  nonSpace = true;
                }
            }
          }
        if (!nonSpace) {
          return;
        }
        if (!this.sawRoot && !this.reportedTextBeforeRoot) {
          this.fail("text data outside of root node.");
          this.reportedTextBeforeRoot = true;
        }
        if (this.closedRoot && !this.reportedTextAfterRoot) {
          this.fail("text data outside of root node.");
          this.reportedTextAfterRoot = true;
        }
      }
      pushAttribNS(name2, value) {
        var _a2;
        const { prefix, local } = this.qname(name2);
        const attr2 = { name: name2, prefix, local, value };
        this.attribList.push(attr2);
        (_a2 = this.attributeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, attr2);
        if (prefix === "xmlns") {
          const trimmed = value.trim();
          if (this.currentXMLVersion === "1.0" && trimmed === "") {
            this.fail("invalid attempt to undefine prefix in XML 1.0");
          }
          this.topNS[local] = trimmed;
          nsPairCheck(this, local, trimmed);
        } else if (name2 === "xmlns") {
          const trimmed = value.trim();
          this.topNS[""] = trimmed;
          nsPairCheck(this, "", trimmed);
        }
      }
      pushAttribPlain(name2, value) {
        var _a2;
        const attr2 = { name: name2, value };
        this.attribList.push(attr2);
        (_a2 = this.attributeHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, attr2);
      }
      /**
       * End parsing. This performs final well-formedness checks and resets the
       * parser to a clean state.
       *
       * @returns this
       */
      end() {
        var _a2, _b2;
        if (!this.sawRoot) {
          this.fail("document must contain a root element.");
        }
        const { tags } = this;
        while (tags.length > 0) {
          const tag = tags.pop();
          this.fail(`unclosed tag: ${tag.name}`);
        }
        if (this.state !== S_BEGIN && this.state !== S_TEXT) {
          this.fail("unexpected end.");
        }
        const { text: text4 } = this;
        if (text4.length !== 0) {
          (_a2 = this.textHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, text4);
          this.text = "";
        }
        this._closed = true;
        (_b2 = this.endHandler) === null || _b2 === void 0 ? void 0 : _b2.call(this);
        this._init();
        return this;
      }
      /**
       * Resolve a namespace prefix.
       *
       * @param prefix The prefix to resolve.
       *
       * @returns The namespace URI or ``undefined`` if the prefix is not defined.
       */
      resolve(prefix) {
        var _a2, _b2;
        let uri = this.topNS[prefix];
        if (uri !== void 0) {
          return uri;
        }
        const { tags } = this;
        for (let index = tags.length - 1; index >= 0; index--) {
          uri = tags[index].ns[prefix];
          if (uri !== void 0) {
            return uri;
          }
        }
        uri = this.ns[prefix];
        if (uri !== void 0) {
          return uri;
        }
        return (_b2 = (_a2 = this.opt).resolvePrefix) === null || _b2 === void 0 ? void 0 : _b2.call(_a2, prefix);
      }
      /**
       * Parse a qname into its prefix and local name parts.
       *
       * @param name The name to parse
       *
       * @returns
       */
      qname(name2) {
        const colon = name2.indexOf(":");
        if (colon === -1) {
          return { prefix: "", local: name2 };
        }
        const local = name2.slice(colon + 1);
        const prefix = name2.slice(0, colon);
        if (prefix === "" || local === "" || local.includes(":")) {
          this.fail(`malformed name: ${name2}.`);
        }
        return { prefix, local };
      }
      processAttribsNS() {
        var _a2;
        const { attribList } = this;
        const tag = this.tag;
        {
          const { prefix, local } = this.qname(tag.name);
          tag.prefix = prefix;
          tag.local = local;
          const uri = tag.uri = (_a2 = this.resolve(prefix)) !== null && _a2 !== void 0 ? _a2 : "";
          if (prefix !== "") {
            if (prefix === "xmlns") {
              this.fail('tags may not have "xmlns" as prefix.');
            }
            if (uri === "") {
              this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
              tag.uri = prefix;
            }
          }
        }
        if (attribList.length === 0) {
          return;
        }
        const { attributes } = tag;
        const seen = /* @__PURE__ */ new Set();
        for (const attr2 of attribList) {
          const { name: name2, prefix, local } = attr2;
          let uri;
          let eqname;
          if (prefix === "") {
            uri = name2 === "xmlns" ? XMLNS_NAMESPACE : "";
            eqname = name2;
          } else {
            uri = this.resolve(prefix);
            if (uri === void 0) {
              this.fail(`unbound namespace prefix: ${JSON.stringify(prefix)}.`);
              uri = prefix;
            }
            eqname = `{${uri}}${local}`;
          }
          if (seen.has(eqname)) {
            this.fail(`duplicate attribute: ${eqname}.`);
          }
          seen.add(eqname);
          attr2.uri = uri;
          attributes[name2] = attr2;
        }
        this.attribList = [];
      }
      processAttribsPlain() {
        const { attribList } = this;
        const attributes = this.tag.attributes;
        for (const { name: name2, value } of attribList) {
          if (attributes[name2] !== void 0) {
            this.fail(`duplicate attribute: ${name2}.`);
          }
          attributes[name2] = value;
        }
        this.attribList = [];
      }
      /**
       * Handle a complete open tag. This parser code calls this once it has seen
       * the whole tag. This method checks for well-formeness and then emits
       * ``onopentag``.
       */
      openTag() {
        var _a2;
        this.processAttribs();
        const { tags } = this;
        const tag = this.tag;
        tag.isSelfClosing = false;
        (_a2 = this.openTagHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
        tags.push(tag);
        this.state = S_TEXT;
        this.name = "";
      }
      /**
       * Handle a complete self-closing tag. This parser code calls this once it has
       * seen the whole tag. This method checks for well-formeness and then emits
       * ``onopentag`` and ``onclosetag``.
       */
      openSelfClosingTag() {
        var _a2, _b2, _c;
        this.processAttribs();
        const { tags } = this;
        const tag = this.tag;
        tag.isSelfClosing = true;
        (_a2 = this.openTagHandler) === null || _a2 === void 0 ? void 0 : _a2.call(this, tag);
        (_b2 = this.closeTagHandler) === null || _b2 === void 0 ? void 0 : _b2.call(this, tag);
        const top = this.tag = (_c = tags[tags.length - 1]) !== null && _c !== void 0 ? _c : null;
        if (top === null) {
          this.closedRoot = true;
        }
        this.state = S_TEXT;
        this.name = "";
      }
      /**
       * Handle a complete close tag. This parser code calls this once it has seen
       * the whole tag. This method checks for well-formeness and then emits
       * ``onclosetag``.
       */
      closeTag() {
        const { tags, name: name2 } = this;
        this.state = S_TEXT;
        this.name = "";
        if (name2 === "") {
          this.fail("weird empty close tag.");
          this.text += "</>";
          return;
        }
        const handler = this.closeTagHandler;
        let l = tags.length;
        while (l-- > 0) {
          const tag = this.tag = tags.pop();
          this.topNS = tag.ns;
          handler === null || handler === void 0 ? void 0 : handler(tag);
          if (tag.name === name2) {
            break;
          }
          this.fail("unexpected close tag.");
        }
        if (l === 0) {
          this.closedRoot = true;
        } else if (l < 0) {
          this.fail(`unmatched closing tag: ${name2}.`);
          this.text += `</${name2}>`;
        }
      }
      /**
       * Resolves an entity. Makes any necessary well-formedness checks.
       *
       * @param entity The entity to resolve.
       *
       * @returns The parsed entity.
       */
      parseEntity(entity) {
        if (entity[0] !== "#") {
          const defined = this.ENTITIES[entity];
          if (defined !== void 0) {
            return defined;
          }
          this.fail(this.isName(entity) ? "undefined entity." : "disallowed character in entity name.");
          return `&${entity};`;
        }
        let num3 = NaN;
        if (entity[1] === "x" && /^#x[0-9a-f]+$/i.test(entity)) {
          num3 = parseInt(entity.slice(2), 16);
        } else if (/^#[0-9]+$/.test(entity)) {
          num3 = parseInt(entity.slice(1), 10);
        }
        if (!this.isChar(num3)) {
          this.fail("malformed character entity.");
          return `&${entity};`;
        }
        return String.fromCodePoint(num3);
      }
    };
    exports.SaxesParser = SaxesParser2;
  }
});

// node_modules/@rdkit/rdkit/dist/RDKit_minimal.js
var require_RDKit_minimal = __commonJS({
  "node_modules/@rdkit/rdkit/dist/RDKit_minimal.js"(exports, module) {
    var initRDKitModule = (() => {
      var _scriptName = globalThis.document?.currentScript?.src;
      return async function(moduleArg = {}) {
        var Module = moduleArg;
        var ENVIRONMENT_IS_WEB = !!globalThis.window;
        var ENVIRONMENT_IS_WORKER = !!globalThis.WorkerGlobalScope;
        var ENVIRONMENT_IS_NODE = globalThis.process?.versions?.node && globalThis.process?.type != "renderer";
        var thisProgram = "./this.program";
        if (typeof __filename !== "undefined") _scriptName = __filename;
        else if (ENVIRONMENT_IS_WORKER) _scriptName = self.location.href;
        var scriptDirectory = "";
        function locateFile(path) {
          if (Module["locateFile"]) return Module["locateFile"](path, scriptDirectory);
          return scriptDirectory + path;
        }
        var readAsync, readBinary;
        if (ENVIRONMENT_IS_NODE) {
          var fs = __require("node:fs");
          scriptDirectory = __dirname + "/";
          readBinary = (filename) => {
            filename = isFileURI(filename) ? new URL(filename) : filename;
            var ret = fs.readFileSync(filename);
            return ret;
          };
          readAsync = async (filename, binary = true) => {
            filename = isFileURI(filename) ? new URL(filename) : filename;
            var ret = fs.readFileSync(filename, binary ? void 0 : "utf8");
            return ret;
          };
          if (process.argv.length > 1) thisProgram = process.argv[1].replace(/\\/g, "/");
          process.argv.slice(2);
          0;
        } else if (ENVIRONMENT_IS_WEB || ENVIRONMENT_IS_WORKER) {
          try {
            scriptDirectory = new URL(".", _scriptName).href;
          } catch {
          }
          if (ENVIRONMENT_IS_WORKER) readBinary = (url) => {
            var xhr = new XMLHttpRequest();
            xhr.open("GET", url, false);
            xhr.responseType = "arraybuffer";
            xhr.send(null);
            return new Uint8Array(xhr.response);
          };
          readAsync = async (url) => {
            if (isFileURI(url)) return new Promise((resolve, reject) => {
              var xhr = new XMLHttpRequest();
              xhr.open("GET", url, true);
              xhr.responseType = "arraybuffer";
              xhr.onload = () => {
                if (xhr.status == 200 || xhr.status == 0 && xhr.response) {
                  resolve(xhr.response);
                  return;
                }
                reject(xhr.status);
              };
              xhr.onerror = reject;
              xhr.send(null);
            });
            var response = await fetch(url, { credentials: "same-origin" });
            if (response.ok) return response.arrayBuffer();
            throw new Error(response.status + " : " + response.url);
          };
        }
        var out = console.log.bind(console);
        var err2 = console.error.bind(console);
        var ABORT = false;
        var isFileURI = (filename) => filename.startsWith("file://");
        function writeStackCookie() {
          let max2 = _emscripten_stack_get_end();
          if (max2 == 0) max2 += 4;
          HEAPU32[max2 >>> 2 >>> 0] = 34821223;
          HEAPU32[max2 + 4 >>> 2 >>> 0] = 2310721022;
          HEAPU32[0] = 1668509029;
        }
        function u32ToHexString(num3) {
          return "0x" + (num3 >>> 0).toString(16).padStart(8, "0");
        }
        function checkStackCookie() {
          if (ABORT) return;
          let max2 = _emscripten_stack_get_end();
          if (max2 == 0) max2 += 4;
          const val1 = HEAPU32[max2 >>> 2 >>> 0];
          const val2 = HEAPU32[max2 + 4 >>> 2 >>> 0];
          if (val1 != 34821223 || val2 != 2310721022) abort(`Stack overflow! Stack cookie has been overwritten at ${ptrToString(max2)}, expected hex dwords ${u32ToHexString(2310721022)} and ${u32ToHexString(34821223)}, but received ${u32ToHexString(val2)} ${u32ToHexString(val1)}`);
          if (HEAPU32[0] != 1668509029) abort("Runtime error: The application has corrupted its heap memory area (address zero)!");
        }
        var runtimeInitialized = false;
        function getMemoryBuffer() {
          return wasmMemory.buffer;
        }
        function updateMemoryViews() {
          if (HEAP8?.buffer?.resizable) return;
          var b = getMemoryBuffer();
          HEAP8 = new Int8Array(b);
          HEAP16 = new Int16Array(b);
          HEAPU8 = new Uint8Array(b);
          HEAPU16 = new Uint16Array(b);
          HEAP32 = new Int32Array(b);
          HEAPU32 = new Uint32Array(b);
          HEAPF32 = new Float32Array(b);
          HEAPF64 = new Float64Array(b);
          HEAP64 = new BigInt64Array(b);
          HEAPU64 = new BigUint64Array(b);
        }
        function preRun() {
          var preRun2 = Module["preRun"];
          if (preRun2) {
            if (typeof preRun2 === "function") preRun2 = [preRun2];
            onPreRuns.push(...preRun2);
          }
          callRuntimeCallbacks(onPreRuns);
        }
        function initRuntime() {
          runtimeInitialized = true;
          checkStackCookie();
          if (!Module["noFSInit"] && !FS.initialized) FS.init();
          TTY.init();
          wasmExports["Y"]();
          FS.ignorePermissions = false;
          checkStackCookie();
        }
        function postRun() {
          checkStackCookie();
          var postRun2 = Module["postRun"];
          if (postRun2) {
            if (typeof postRun2 === "function") postRun2 = [postRun2];
            onPostRuns.push(...postRun2);
          }
          callRuntimeCallbacks(onPostRuns);
        }
        function abort(what) {
          Module["onAbort"]?.(what);
          what = `Aborted(${what})`;
          err2(what);
          ABORT = true;
          what += ". Build with -sASSERTIONS for more info.";
          if (runtimeInitialized) ___trap();
          throw new WebAssembly.RuntimeError(what);
        }
        var wasmBinaryFile;
        function findWasmBinary() {
          return locateFile("RDKit_minimal.wasm");
        }
        function getBinarySync(file) {
          if (readBinary) return readBinary(file);
          throw "both async and sync fetching of the wasm failed";
        }
        async function getWasmBinary(binaryFile) {
          if (true) try {
            return await readAsync(binaryFile);
          } catch {
          }
          return getBinarySync(binaryFile);
        }
        async function instantiateArrayBuffer(binaryFile, imports) {
          try {
            var binary = await getWasmBinary(binaryFile);
            var instance = await WebAssembly.instantiate(binary, imports);
            return instance;
          } catch (reason) {
            err2(`failed to asynchronously prepare wasm: ${reason}`);
            abort(reason);
          }
        }
        async function instantiateAsync(binary, binaryFile, imports) {
          if (!binary && !isFileURI(binaryFile) && !ENVIRONMENT_IS_NODE) try {
            var response = fetch(binaryFile, { credentials: "same-origin" });
            var instantiationResult = await WebAssembly.instantiateStreaming(response, imports);
            return instantiationResult;
          } catch (reason) {
            err2(`wasm streaming compile failed: ${reason}`);
            err2("falling back to ArrayBuffer instantiation");
          }
          return instantiateArrayBuffer(binaryFile, imports);
        }
        function getWasmImports() {
          var imports = { a: wasmImports };
          return imports;
        }
        var HEAP32;
        var HEAP8;
        var HEAPU32;
        var callRuntimeCallbacks = (callbacks) => {
          while (callbacks.length > 0) callbacks.shift()(Module);
        };
        var onPostRuns = [];
        var onPreRuns = [];
        function ptrToString(ptr) {
          ptr >>>= 0;
          return "0x" + ptr.toString(16).padStart(8, "0");
        }
        var FS_createDataFile = (...args) => FS.createDataFile(...args);
        var preloadPlugins = [];
        var FS_handledByPreloadPlugin = async (byteArray, fullname) => {
          if (typeof Browser !== "undefined") Browser.init();
          for (var plugin of preloadPlugins) if (plugin["canHandle"](fullname)) return plugin["handle"](byteArray, fullname);
          return byteArray;
        };
        var PATH = { isAbs: (path) => path.charAt(0) === "/", splitPath: (filename) => /^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/.exec(filename).slice(1), normalizeArray: (parts, allowAboveRoot) => {
          var up = 0;
          for (var i2 = parts.length - 1; i2 >= 0; i2--) {
            var last2 = parts[i2];
            if (last2 === ".") parts.splice(i2, 1);
            else if (last2 === "..") {
              parts.splice(i2, 1);
              up++;
            } else if (up) {
              parts.splice(i2, 1);
              up--;
            }
          }
          if (allowAboveRoot) for (; up; up--) parts.unshift("..");
          return parts;
        }, normalize: (path) => {
          var isAbsolute = PATH.isAbs(path), trailingSlash = path.slice(-1) === "/";
          path = PATH.normalizeArray(path.split("/").filter((p) => !!p), !isAbsolute).join("/");
          if (!path && !isAbsolute) path = ".";
          if (path && trailingSlash) path += "/";
          return (isAbsolute ? "/" : "") + path;
        }, dirname: (path) => {
          var result = PATH.splitPath(path), root = result[0], dir = result[1];
          if (!root && !dir) return ".";
          if (dir) dir = dir.slice(0, -1);
          return root + dir;
        }, basename: (path) => path && path.match(/([^\/]+|\/)\/*$/)[1], join: (...paths) => PATH.normalize(paths.join("/")), join2: (l, r) => PATH.normalize(l + "/" + r) };
        var PATH_FS = { resolve: (...args) => {
          var resolvedPath = "", resolvedAbsolute = false;
          for (var i2 = args.length - 1; i2 >= -1 && !resolvedAbsolute; i2--) {
            var path = i2 >= 0 ? args[i2] : FS.cwd();
            if (typeof path !== "string") throw new TypeError("Arguments to path.resolve must be strings");
            else if (!path) return "";
            resolvedPath = path + "/" + resolvedPath;
            resolvedAbsolute = PATH.isAbs(path);
          }
          resolvedPath = PATH.normalizeArray(resolvedPath.split("/").filter((p) => !!p), !resolvedAbsolute).join("/");
          return (resolvedAbsolute ? "/" : "") + resolvedPath || ".";
        }, relative: (from, to) => {
          from = PATH_FS.resolve(from).slice(1);
          to = PATH_FS.resolve(to).slice(1);
          function trim(arr) {
            var start = 0;
            for (; start < arr.length; start++) if (arr[start] !== "") break;
            var end = arr.length - 1;
            for (; end >= 0; end--) if (arr[end] !== "") break;
            if (start > end) return [];
            return arr.slice(start, end - start + 1);
          }
          var fromParts = trim(from.split("/"));
          var toParts = trim(to.split("/"));
          var length = Math.min(fromParts.length, toParts.length);
          var samePartsLength = length;
          for (var i2 = 0; i2 < length; i2++) if (fromParts[i2] !== toParts[i2]) {
            samePartsLength = i2;
            break;
          }
          var outputParts = [];
          for (i2 = samePartsLength; i2 < fromParts.length; i2++) outputParts.push("..");
          outputParts = outputParts.concat(toParts.slice(samePartsLength));
          return outputParts.join("/");
        } };
        var dependenciesPromise = null;
        var dependenciesPromiseResolve = null;
        var resolveRunDependencies = async () => dependenciesPromise;
        var runDependencies = 0;
        var removeRunDependency = () => {
          runDependencies--;
          Module["monitorRunDependencies"]?.(runDependencies);
          if (!runDependencies) dependenciesPromiseResolve();
        };
        var addRunDependency = () => {
          if (!runDependencies) dependenciesPromise = new Promise((resolve) => dependenciesPromiseResolve = resolve);
          runDependencies++;
          Module["monitorRunDependencies"]?.(runDependencies);
        };
        var asyncLoad = async (url) => {
          var arrayBuffer = await readAsync(url);
          return new Uint8Array(arrayBuffer);
        };
        var getUniqueRunDependency = (id3) => id3;
        var FS_preloadFile = async (parent, name2, url, canRead, canWrite, dontCreateFile, canOwn, preFinish) => {
          var fullname = name2 ? PATH_FS.resolve(PATH.join2(parent, name2)) : parent;
          getUniqueRunDependency(`cp ${fullname}`);
          addRunDependency();
          try {
            var byteArray = url;
            if (typeof url === "string") byteArray = await asyncLoad(url);
            byteArray = await FS_handledByPreloadPlugin(byteArray, fullname);
            preFinish?.();
            if (!dontCreateFile) FS_createDataFile(parent, name2, byteArray, canRead, canWrite, canOwn);
          } finally {
            removeRunDependency();
          }
        };
        var lengthBytesUTF8 = (str3) => {
          var len = 0;
          for (var i2 = 0; i2 < str3.length; ++i2) {
            var u = str3.codePointAt(i2);
            if (u <= 127) len++;
            else if (u <= 2047) len += 2;
            else if (u <= 65535) len += 3;
            else {
              len += 4;
              i2++;
            }
          }
          return len;
        };
        var stringToUTF8Array = (str3, heap, outIdx, maxBytesToWrite) => {
          outIdx >>>= 0;
          if (!(maxBytesToWrite > 0)) return 0;
          var startIdx = outIdx;
          var endIdx = outIdx + maxBytesToWrite - 1;
          for (var i2 = 0; i2 < str3.length; ++i2) {
            var u = str3.codePointAt(i2);
            if (u <= 127) {
              if (outIdx >= endIdx) break;
              heap[outIdx++ >>> 0] = u;
            } else if (u <= 2047) {
              if (outIdx + 1 >= endIdx) break;
              heap[outIdx++ >>> 0] = 192 | u >> 6;
              heap[outIdx++ >>> 0] = 128 | u & 63;
            } else if (u <= 65535) {
              if (outIdx + 2 >= endIdx) break;
              heap[outIdx++ >>> 0] = 224 | u >> 12;
              heap[outIdx++ >>> 0] = 128 | u >> 6 & 63;
              heap[outIdx++ >>> 0] = 128 | u & 63;
            } else {
              if (outIdx + 3 >= endIdx) break;
              heap[outIdx++ >>> 0] = 240 | u >> 18;
              heap[outIdx++ >>> 0] = 128 | u >> 12 & 63;
              heap[outIdx++ >>> 0] = 128 | u >> 6 & 63;
              heap[outIdx++ >>> 0] = 128 | u & 63;
              i2++;
            }
          }
          heap[outIdx >>> 0] = 0;
          return outIdx - startIdx;
        };
        var intArrayFromString = (stringy, dontAddNull, length) => {
          var len = length > 0 ? length : lengthBytesUTF8(stringy) + 1;
          var u8array = new Array(len);
          var numBytesWritten = stringToUTF8Array(stringy, u8array, 0, u8array.length);
          if (dontAddNull) u8array.length = numBytesWritten;
          return u8array;
        };
        var FS_fileDataToTypedArray = (data) => {
          if (typeof data === "string") data = intArrayFromString(data, true);
          if (!data.subarray) data = new Uint8Array(data);
          return data;
        };
        var FS_getMode = (canRead, canWrite) => {
          var mode = 0;
          if (canRead) mode |= 365;
          if (canWrite) mode |= 146;
          return mode;
        };
        var FS_modeStringToFlags = (str3) => {
          if (typeof str3 !== "string") return str3;
          var flagModes = { r: 0, "r+": 2, w: 577, "w+": 578, a: 1089, "a+": 1090 };
          var flags = flagModes[str3];
          if (typeof flags === "undefined") throw new Error(`Unknown file open mode: ${str3}`);
          return flags;
        };
        var alignMemory = (size, alignment) => Math.ceil(size / alignment) * alignment;
        var HEAPU8;
        var zeroMemory = (ptr, size) => HEAPU8.fill(0, ptr, ptr + size);
        var mmapAlloc = (size) => {
          size = alignMemory(size, 65536);
          var ptr = _emscripten_builtin_memalign(65536, size);
          if (ptr) zeroMemory(ptr, size);
          return ptr;
        };
        var MEMFS = { ops_table: null, mount(mount) {
          return MEMFS.createNode(null, "/", 16895, 0);
        }, createNode(parent, name2, mode, dev) {
          if (FS.isBlkdev(mode) || FS.isFIFO(mode)) throw new FS.ErrnoError(63);
          MEMFS.ops_table ||= { dir: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, lookup: MEMFS.node_ops.lookup, mknod: MEMFS.node_ops.mknod, rename: MEMFS.node_ops.rename, unlink: MEMFS.node_ops.unlink, rmdir: MEMFS.node_ops.rmdir, readdir: MEMFS.node_ops.readdir, symlink: MEMFS.node_ops.symlink }, stream: { llseek: MEMFS.stream_ops.llseek } }, file: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: { llseek: MEMFS.stream_ops.llseek, read: MEMFS.stream_ops.read, write: MEMFS.stream_ops.write, mmap: MEMFS.stream_ops.mmap, msync: MEMFS.stream_ops.msync } }, link: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr, readlink: MEMFS.node_ops.readlink }, stream: {} }, chrdev: { node: { getattr: MEMFS.node_ops.getattr, setattr: MEMFS.node_ops.setattr }, stream: FS.chrdev_stream_ops } };
          var node = FS.createNode(parent, name2, mode, dev);
          if (FS.isDir(node.mode)) {
            node.node_ops = MEMFS.ops_table.dir.node;
            node.stream_ops = MEMFS.ops_table.dir.stream;
            node.contents = {};
          } else if (FS.isFile(node.mode)) {
            node.node_ops = MEMFS.ops_table.file.node;
            node.stream_ops = MEMFS.ops_table.file.stream;
            node.usedBytes = 0;
            node.contents = MEMFS.emptyFileContents ??= new Uint8Array(0);
          } else if (FS.isLink(node.mode)) {
            node.node_ops = MEMFS.ops_table.link.node;
            node.stream_ops = MEMFS.ops_table.link.stream;
          } else if (FS.isChrdev(node.mode)) {
            node.node_ops = MEMFS.ops_table.chrdev.node;
            node.stream_ops = MEMFS.ops_table.chrdev.stream;
          }
          node.atime = node.mtime = node.ctime = Date.now();
          if (parent) {
            parent.contents[name2] = node;
            parent.atime = parent.mtime = parent.ctime = node.atime;
          }
          return node;
        }, getFileDataAsTypedArray(node) {
          return node.contents.subarray(0, node.usedBytes);
        }, expandFileStorage(node, newCapacity) {
          var prevCapacity = node.contents.length;
          if (prevCapacity >= newCapacity) return;
          newCapacity = Math.max(newCapacity, prevCapacity * (prevCapacity < 1048576 ? 2 : 1.125) >>> 0);
          if (prevCapacity) newCapacity = Math.max(newCapacity, 256);
          var oldContents = MEMFS.getFileDataAsTypedArray(node);
          node.contents = new Uint8Array(newCapacity);
          node.contents.set(oldContents);
        }, resizeFileStorage(node, newSize) {
          if (node.usedBytes == newSize) return;
          var oldContents = node.contents;
          node.contents = new Uint8Array(newSize);
          node.contents.set(oldContents.subarray(0, Math.min(newSize, node.usedBytes)));
          node.usedBytes = newSize;
        }, node_ops: { getattr(node) {
          var attr2 = {};
          attr2.dev = FS.isChrdev(node.mode) ? node.id : 1;
          attr2.ino = node.id;
          attr2.mode = node.mode;
          attr2.nlink = 1;
          attr2.uid = 0;
          attr2.gid = 0;
          attr2.rdev = node.rdev;
          if (FS.isDir(node.mode)) attr2.size = 4096;
          else if (FS.isFile(node.mode)) attr2.size = node.usedBytes;
          else if (FS.isLink(node.mode)) attr2.size = node.link.length;
          else attr2.size = 0;
          attr2.atime = new Date(node.atime);
          attr2.mtime = new Date(node.mtime);
          attr2.ctime = new Date(node.ctime);
          attr2.blksize = 4096;
          attr2.blocks = Math.ceil(attr2.size / attr2.blksize);
          return attr2;
        }, setattr(node, attr2) {
          for (const key2 of ["mode", "atime", "mtime", "ctime"]) if (attr2[key2] != null) node[key2] = attr2[key2];
          if (attr2.size !== void 0) MEMFS.resizeFileStorage(node, attr2.size);
        }, lookup(parent, name2) {
          if (!MEMFS.doesNotExistError) {
            MEMFS.doesNotExistError = new FS.ErrnoError(44);
            MEMFS.doesNotExistError.stack = "<generic error, no stack>";
          }
          throw MEMFS.doesNotExistError;
        }, mknod(parent, name2, mode, dev) {
          return MEMFS.createNode(parent, name2, mode, dev);
        }, rename(old_node, new_dir, new_name) {
          var new_node;
          try {
            new_node = FS.lookupNode(new_dir, new_name);
          } catch (e) {
          }
          if (new_node && FS.isDir(old_node.mode)) for (var i2 in new_node.contents) throw new FS.ErrnoError(55);
          delete old_node.parent.contents[old_node.name];
          new_dir.contents[new_name] = old_node;
          old_node.name = new_name;
          new_dir.ctime = new_dir.mtime = old_node.parent.ctime = old_node.parent.mtime = Date.now();
        }, unlink(parent, name2) {
          delete parent.contents[name2];
          parent.ctime = parent.mtime = Date.now();
        }, rmdir(parent, name2) {
          var node = FS.lookupNode(parent, name2);
          for (var i2 in node.contents) throw new FS.ErrnoError(55);
          delete parent.contents[name2];
          parent.ctime = parent.mtime = Date.now();
        }, readdir(node) {
          return [".", "..", ...Object.keys(node.contents)];
        }, symlink(parent, newname, oldpath) {
          var node = MEMFS.createNode(parent, newname, 41471, 0);
          node.link = oldpath;
          return node;
        }, readlink(node) {
          if (!FS.isLink(node.mode)) throw new FS.ErrnoError(28);
          return node.link;
        } }, stream_ops: { read(stream, buffer, offset, length, position) {
          var contents = stream.node.contents;
          if (position >= stream.node.usedBytes) return 0;
          var size = Math.min(stream.node.usedBytes - position, length);
          buffer.set(contents.subarray(position, position + size), offset);
          return size;
        }, write(stream, buffer, offset, length, position, canOwn) {
          if (buffer.buffer === HEAP8.buffer) canOwn = false;
          if (!length) return 0;
          var node = stream.node;
          node.mtime = node.ctime = Date.now();
          if (canOwn) {
            node.contents = buffer.subarray(offset, offset + length);
            node.usedBytes = length;
          } else if (!node.usedBytes && !position) {
            node.contents = buffer.slice(offset, offset + length);
            node.usedBytes = length;
          } else {
            MEMFS.expandFileStorage(node, position + length);
            node.contents.set(buffer.subarray(offset, offset + length), position);
            node.usedBytes = Math.max(node.usedBytes, position + length);
          }
          return length;
        }, llseek(stream, offset, whence) {
          var position = offset;
          if (whence === 1) position += stream.position;
          else if (whence === 2) {
            if (FS.isFile(stream.node.mode)) position += stream.node.usedBytes;
          }
          if (position < 0) throw new FS.ErrnoError(28);
          return position;
        }, mmap(stream, length, position, prot, flags) {
          if (!FS.isFile(stream.node.mode)) throw new FS.ErrnoError(43);
          var ptr;
          var allocated;
          var contents = stream.node.contents;
          if (!(flags & 2) && contents.buffer === HEAP8.buffer) {
            allocated = false;
            ptr = contents.byteOffset;
          } else {
            allocated = true;
            ptr = mmapAlloc(length);
            if (!ptr) throw new FS.ErrnoError(48);
            if (contents) {
              if (position > 0 || position + length < contents.length) if (contents.subarray) contents = contents.subarray(position, position + length);
              else contents = contents.slice(position, position + length);
              HEAP8.set(contents, ptr >>> 0);
            }
          }
          return { ptr, allocated };
        }, msync(stream, buffer, offset, length, mmapFlags) {
          MEMFS.stream_ops.write(stream, buffer, 0, length, offset, false);
          return 0;
        } } };
        var FS_stdin_getChar_buffer = [];
        var FS_stdin_getChar = () => {
          if (!FS_stdin_getChar_buffer.length) {
            var result = null;
            if (ENVIRONMENT_IS_NODE) {
              var buf = Buffer.alloc(256);
              var bytesRead = 0;
              try {
                bytesRead = fs.readSync(process.stdin.fd, buf, 0, 256);
              } catch (e) {
                if (e.toString().includes("EOF")) bytesRead = 0;
                else throw e;
              }
              if (bytesRead > 0) result = buf.toString("utf-8", 0, bytesRead);
            } else if (globalThis.window?.prompt) {
              result = window.prompt("Input: ");
              if (result !== null) result += "\n";
            }
            if (!result) return null;
            FS_stdin_getChar_buffer = intArrayFromString(result, true);
          }
          return FS_stdin_getChar_buffer.shift();
        };
        var UTF8Decoder = globalThis.TextDecoder && new TextDecoder();
        var findStringEnd = (heapOrArray, idx, maxBytesToRead, ignoreNul) => {
          var maxIdx = idx + maxBytesToRead;
          if (ignoreNul) return maxIdx;
          while (heapOrArray[idx] && !(idx >= maxIdx)) ++idx;
          return idx;
        };
        var UTF8ArrayToString = (heapOrArray, idx = 0, maxBytesToRead, ignoreNul) => {
          idx >>>= 0;
          var endPtr = findStringEnd(heapOrArray, idx, maxBytesToRead, ignoreNul);
          if (endPtr - idx > 16 && heapOrArray.buffer && UTF8Decoder) return UTF8Decoder.decode(heapOrArray.subarray(idx, endPtr));
          var str3 = "";
          while (idx < endPtr) {
            var u0 = heapOrArray[idx++];
            if (!(u0 & 128)) {
              str3 += String.fromCharCode(u0);
              continue;
            }
            var u1 = heapOrArray[idx++] & 63;
            if ((u0 & 224) == 192) {
              str3 += String.fromCharCode((u0 & 31) << 6 | u1);
              continue;
            }
            var u2 = heapOrArray[idx++] & 63;
            if ((u0 & 240) == 224) u0 = (u0 & 15) << 12 | u1 << 6 | u2;
            else u0 = (u0 & 7) << 18 | u1 << 12 | u2 << 6 | heapOrArray[idx++] & 63;
            if (u0 < 65536) str3 += String.fromCharCode(u0);
            else {
              var ch = u0 - 65536;
              str3 += String.fromCharCode(55296 | ch >> 10, 56320 | ch & 1023);
            }
          }
          return str3;
        };
        var TTY = { ttys: [], init() {
        }, shutdown() {
        }, register(dev, ops) {
          TTY.ttys[dev] = { input: [], output: [], ops };
          FS.registerDevice(dev, TTY.stream_ops);
        }, stream_ops: { open(stream) {
          var tty = TTY.ttys[stream.node.rdev];
          if (!tty) throw new FS.ErrnoError(43);
          stream.tty = tty;
          stream.seekable = false;
        }, close(stream) {
          stream.tty.ops.fsync(stream.tty);
        }, fsync(stream) {
          stream.tty.ops.fsync(stream.tty);
        }, read(stream, buffer, offset, length, pos) {
          if (!stream.tty || !stream.tty.ops.get_char) throw new FS.ErrnoError(60);
          var bytesRead = 0;
          for (var i2 = 0; i2 < length; i2++) {
            var result;
            try {
              result = stream.tty.ops.get_char(stream.tty);
            } catch (e) {
              throw new FS.ErrnoError(29);
            }
            if (result === void 0 && !bytesRead) throw new FS.ErrnoError(6);
            if (result === null || result === void 0) break;
            bytesRead++;
            buffer[offset + i2] = result;
            if (result === 10) break;
          }
          if (bytesRead) stream.node.atime = Date.now();
          return bytesRead;
        }, write(stream, buffer, offset, length, pos) {
          if (!stream.tty || !stream.tty.ops.put_char) throw new FS.ErrnoError(60);
          try {
            for (var i2 = 0; i2 < length; i2++) stream.tty.ops.put_char(stream.tty, buffer[offset + i2]);
          } catch (e) {
            throw new FS.ErrnoError(29);
          }
          if (length) stream.node.mtime = stream.node.ctime = Date.now();
          return i2;
        } }, default_tty_ops: { get_char(tty) {
          return FS_stdin_getChar();
        }, put_char(tty, val) {
          if (val === null || val === 10) {
            out(UTF8ArrayToString(tty.output));
            tty.output = [];
          } else if (val != 0) tty.output.push(val);
        }, fsync(tty) {
          if (tty.output?.length > 0) {
            out(UTF8ArrayToString(tty.output));
            tty.output = [];
          }
        }, ioctl_tcgets(tty) {
          return { c_iflag: 25856, c_oflag: 5, c_cflag: 191, c_lflag: 35387, c_cc: [3, 28, 127, 21, 4, 0, 1, 0, 17, 19, 26, 0, 18, 15, 23, 22, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] };
        }, ioctl_tcsets(tty, optional_actions, data) {
          return 0;
        }, ioctl_tiocgwinsz(tty) {
          return [24, 80];
        } }, default_tty1_ops: { put_char(tty, val) {
          if (val === null || val === 10) {
            err2(UTF8ArrayToString(tty.output));
            tty.output = [];
          } else if (val != 0) tty.output.push(val);
        }, fsync(tty) {
          if (tty.output?.length > 0) {
            err2(UTF8ArrayToString(tty.output));
            tty.output = [];
          }
        } } };
        var initRandomFill = () => {
          if (ENVIRONMENT_IS_NODE) {
            var nodeCrypto = __require("node:crypto");
            return (view) => (nodeCrypto.randomFillSync(view), 0);
          }
          return (view) => (crypto.getRandomValues(view), 0);
        };
        var randomFill = (view) => (randomFill = initRandomFill())(view);
        var FS = { root: null, mounts: [], devices: {}, streams: [], nextInode: 1, nameTable: [], currentPath: "/", initialized: false, ignorePermissions: true, syncFSRequests: 0, ErrnoError: class {
          name = "ErrnoError";
          constructor(errno) {
            this.errno = errno;
          }
        }, FSStream: class {
          shared = {};
          get object() {
            return this.node;
          }
          set object(val) {
            this.node = val;
          }
          get isRead() {
            return (this.flags & 2097155) !== 1;
          }
          get isWrite() {
            return (this.flags & 2097155) !== 0;
          }
          get isAppend() {
            return this.flags & 1024;
          }
          get flags() {
            return this.shared.flags;
          }
          set flags(val) {
            this.shared.flags = val;
          }
          get position() {
            return this.shared.position;
          }
          set position(val) {
            this.shared.position = val;
          }
        }, FSNode: class {
          node_ops = {};
          stream_ops = {};
          readMode = 365;
          writeMode = 146;
          mounted = null;
          constructor(parent, name2, mode, rdev) {
            if (!parent) parent = this;
            this.parent = parent;
            this.mount = parent.mount;
            this.id = FS.nextInode++;
            this.name = name2;
            this.mode = mode;
            this.rdev = rdev;
            this.atime = this.mtime = this.ctime = Date.now();
          }
          get read() {
            return (this.mode & this.readMode) === this.readMode;
          }
          set read(val) {
            val ? this.mode |= this.readMode : this.mode &= ~this.readMode;
          }
          get write() {
            return (this.mode & this.writeMode) === this.writeMode;
          }
          set write(val) {
            val ? this.mode |= this.writeMode : this.mode &= ~this.writeMode;
          }
          get isFolder() {
            return FS.isDir(this.mode);
          }
          get isDevice() {
            return FS.isChrdev(this.mode);
          }
          addListener(cb, exclusive = false) {
            var entry2 = { cb, exclusive };
            var listeners = this.listeners ??= /* @__PURE__ */ new Set();
            listeners.add(entry2);
            return { listeners, entry: entry2 };
          }
          notifyListeners(flags) {
            if (!this.listeners) return;
            var excl;
            for (var entry2 of this.listeners) if (entry2.exclusive) (excl ||= []).push(entry2);
            else entry2.cb(flags);
            if (excl) {
              var i2 = (this.exclTurn || 0) % excl.length;
              this.exclTurn = i2 + 1;
              excl[i2].cb(flags);
            }
          }
        }, lookupPath(path, opts = {}) {
          if (!path) throw new FS.ErrnoError(44);
          opts.follow_mount ??= true;
          if (!PATH.isAbs(path)) path = FS.cwd() + "/" + path;
          linkloop: for (var nlinks = 0; nlinks < 40; nlinks++) {
            var parts = path.split("/").filter((p) => !!p);
            var current = FS.root;
            var current_path = "/";
            for (var i2 = 0; i2 < parts.length; i2++) {
              var islast = i2 === parts.length - 1;
              if (islast && opts.parent) break;
              if (parts[i2] === ".") continue;
              if (parts[i2] === "..") {
                current_path = PATH.dirname(current_path);
                if (FS.isRoot(current)) {
                  path = current_path + "/" + parts.slice(i2 + 1).join("/");
                  nlinks--;
                  continue linkloop;
                } else current = current.parent;
                continue;
              }
              current_path = PATH.join2(current_path, parts[i2]);
              try {
                current = FS.lookupNode(current, parts[i2]);
              } catch (e) {
                if (e?.errno === 44 && islast && opts.noent_okay) return { path: current_path };
                throw e;
              }
              if (FS.isMountpoint(current) && (!islast || opts.follow_mount)) current = current.mounted.root;
              if (FS.isLink(current.mode) && (!islast || opts.follow)) {
                if (!current.node_ops.readlink) throw new FS.ErrnoError(52);
                var link = current.node_ops.readlink(current);
                if (!PATH.isAbs(link)) link = PATH.dirname(current_path) + "/" + link;
                path = link + "/" + parts.slice(i2 + 1).join("/");
                continue linkloop;
              }
            }
            return { path: current_path, node: current };
          }
          throw new FS.ErrnoError(32);
        }, getPath(node) {
          var path;
          while (true) {
            if (FS.isRoot(node)) {
              var mount = node.mount.mountpoint;
              if (!path) return mount;
              return mount[mount.length - 1] !== "/" ? `${mount}/${path}` : mount + path;
            }
            path = path ? `${node.name}/${path}` : node.name;
            node = node.parent;
          }
        }, hashName(parentid, name2) {
          var hash = 0;
          for (var i2 = 0; i2 < name2.length; i2++) hash = (hash << 5) - hash + name2.charCodeAt(i2) | 0;
          return (parentid + hash >>> 0) % FS.nameTable.length;
        }, hashAddNode(node) {
          var hash = FS.hashName(node.parent.id, node.name);
          node.name_next = FS.nameTable[hash];
          FS.nameTable[hash] = node;
        }, hashRemoveNode(node) {
          var hash = FS.hashName(node.parent.id, node.name);
          if (FS.nameTable[hash] === node) FS.nameTable[hash] = node.name_next;
          else {
            var current = FS.nameTable[hash];
            while (current) {
              if (current.name_next === node) {
                current.name_next = node.name_next;
                break;
              }
              current = current.name_next;
            }
          }
        }, lookupNode(parent, name2) {
          var errCode = FS.mayLookup(parent);
          if (errCode) throw new FS.ErrnoError(errCode);
          var hash = FS.hashName(parent.id, name2);
          for (var node = FS.nameTable[hash]; node; node = node.name_next) {
            var nodeName = node.name;
            if (node.parent.id === parent.id && nodeName === name2) return node;
          }
          return FS.lookup(parent, name2);
        }, createNode(parent, name2, mode, rdev) {
          var node = new FS.FSNode(parent, name2, mode, rdev);
          FS.hashAddNode(node);
          return node;
        }, destroyNode(node) {
          FS.hashRemoveNode(node);
        }, isRoot(node) {
          return node === node.parent;
        }, isMountpoint(node) {
          return !!node.mounted;
        }, isFile(mode) {
          return (mode & 61440) === 32768;
        }, isDir(mode) {
          return (mode & 61440) === 16384;
        }, isLink(mode) {
          return (mode & 61440) === 40960;
        }, isChrdev(mode) {
          return (mode & 61440) === 8192;
        }, isBlkdev(mode) {
          return (mode & 61440) === 24576;
        }, isFIFO(mode) {
          return (mode & 61440) === 4096;
        }, isSocket(mode) {
          return (mode & 49152) === 49152;
        }, flagsToPermissionString(flag3) {
          var perms = ["r", "w", "rw"][flag3 & 3];
          if (flag3 & 512) perms += "w";
          return perms;
        }, nodePermissions(node, perms) {
          if (FS.ignorePermissions) return 0;
          if (perms.includes("r") && !(node.mode & 292)) return 2;
          if (perms.includes("w") && !(node.mode & 146)) return 2;
          if (perms.includes("x") && !(node.mode & 73)) return 2;
          return 0;
        }, mayLookup(dir) {
          if (!FS.isDir(dir.mode)) return 54;
          var errCode = FS.nodePermissions(dir, "x");
          if (errCode) return errCode;
          if (!dir.node_ops.lookup) return 2;
          return 0;
        }, mayCreate(dir, name2) {
          if (!FS.isDir(dir.mode)) return 54;
          try {
            FS.lookupNode(dir, name2);
            return 20;
          } catch (e) {
          }
          return FS.nodePermissions(dir, "wx");
        }, mayDelete(dir, name2, isdir) {
          var node;
          try {
            node = FS.lookupNode(dir, name2);
          } catch (e) {
            return e.errno;
          }
          var errCode = FS.nodePermissions(dir, "wx");
          if (errCode) return errCode;
          if (isdir) {
            if (!FS.isDir(node.mode)) return 54;
            if (FS.isRoot(node) || FS.getPath(node) === FS.cwd()) return 10;
          } else if (FS.isDir(node.mode)) return 31;
          return 0;
        }, mayOpen(node, flags) {
          if (!node) return 44;
          if (FS.isLink(node.mode)) return 32;
          var mode = FS.flagsToPermissionString(flags);
          if (FS.isDir(node.mode)) {
            if (mode !== "r" || flags & 576) return 31;
          }
          return FS.nodePermissions(node, mode);
        }, checkOpExists(op, err3) {
          if (!op) throw new FS.ErrnoError(err3);
          return op;
        }, nextfd() {
          for (var fd2 = 0; fd2 <= 4096; fd2++) if (!FS.streams[fd2]) return fd2;
          throw new FS.ErrnoError(33);
        }, getStreamChecked(fd2) {
          var stream = FS.getStream(fd2);
          if (!stream) throw new FS.ErrnoError(8);
          return stream;
        }, getStream: (fd2) => FS.streams[fd2], createStream(stream, fd2 = -1) {
          stream = Object.assign(new FS.FSStream(), stream);
          if (fd2 == -1) fd2 = FS.nextfd();
          stream.fd = fd2;
          FS.streams[fd2] = stream;
          return stream;
        }, closeStream(fd2) {
          FS.streams[fd2] = null;
        }, dupStream(origStream, fd2 = -1) {
          var stream = FS.createStream(origStream, fd2);
          stream.stream_ops?.dup?.(stream);
          return stream;
        }, doSetAttr(stream, node, attr2) {
          var setattr = stream?.stream_ops.setattr;
          var arg = setattr ? stream : node;
          setattr ??= node.node_ops.setattr;
          FS.checkOpExists(setattr, 63);
          try {
            setattr(arg, attr2);
          } catch (e) {
            if (e instanceof RangeError) throw new FS.ErrnoError(22);
            throw e;
          }
        }, chrdev_stream_ops: { open(stream) {
          var device = FS.getDevice(stream.node.rdev);
          stream.stream_ops = device.stream_ops;
          stream.stream_ops.open?.(stream);
        }, llseek() {
          throw new FS.ErrnoError(70);
        } }, major: (dev) => dev >> 8, minor: (dev) => dev & 255, makedev: (ma, mi) => ma << 8 | mi, registerDevice(dev, ops) {
          FS.devices[dev] = { stream_ops: ops };
        }, getDevice: (dev) => FS.devices[dev], getMounts(mount) {
          var mounts = [];
          var check3 = [mount];
          while (check3.length) {
            var m = check3.pop();
            mounts.push(m);
            check3.push(...m.mounts);
          }
          return mounts;
        }, syncfs(populate, callback) {
          if (typeof populate === "function") {
            callback = populate;
            populate = false;
          }
          FS.syncFSRequests++;
          if (FS.syncFSRequests > 1) err2(`warning: ${FS.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);
          var mounts = FS.getMounts(FS.root.mount);
          var completed = 0;
          function doCallback(errCode) {
            FS.syncFSRequests--;
            return callback(errCode);
          }
          function done(errCode) {
            if (errCode) {
              if (!done.errored) {
                done.errored = true;
                return doCallback(errCode);
              }
              return;
            }
            if (++completed >= mounts.length) doCallback(null);
          }
          for (var mount of mounts) if (mount.type.syncfs) mount.type.syncfs(mount, populate, done);
          else done(null);
        }, mount(type, opts, mountpoint) {
          var root = mountpoint === "/";
          var pseudo = !mountpoint;
          var node;
          if (root && FS.root) throw new FS.ErrnoError(10);
          else if (!root && !pseudo) {
            var lookup2 = FS.lookupPath(mountpoint, { follow_mount: false });
            mountpoint = lookup2.path;
            node = lookup2.node;
            if (FS.isMountpoint(node)) throw new FS.ErrnoError(10);
            if (!FS.isDir(node.mode)) throw new FS.ErrnoError(54);
          }
          var mount = { type, opts, mountpoint, mounts: [] };
          var mountRoot = type.mount(mount);
          mountRoot.mount = mount;
          mount.root = mountRoot;
          if (root) FS.root = mountRoot;
          else if (node) {
            node.mounted = mount;
            if (node.mount) node.mount.mounts.push(mount);
          }
          return mountRoot;
        }, unmount(mountpoint) {
          var lookup2 = FS.lookupPath(mountpoint, { follow_mount: false });
          if (!FS.isMountpoint(lookup2.node)) throw new FS.ErrnoError(28);
          var node = lookup2.node;
          var mount = node.mounted;
          var mounts = FS.getMounts(mount);
          for (var [hash, current] of Object.entries(FS.nameTable)) while (current) {
            var next = current.name_next;
            if (mounts.includes(current.mount)) FS.destroyNode(current);
            current = next;
          }
          node.mounted = null;
          var idx = node.mount.mounts.indexOf(mount);
          node.mount.mounts.splice(idx, 1);
        }, lookup(parent, name2) {
          return parent.node_ops.lookup(parent, name2);
        }, mknod(path, mode, dev) {
          var lookup2 = FS.lookupPath(path, { parent: true });
          var parent = lookup2.node;
          var name2 = PATH.basename(path);
          if (!name2) throw new FS.ErrnoError(28);
          if (name2 === "." || name2 === "..") throw new FS.ErrnoError(20);
          var errCode = FS.mayCreate(parent, name2);
          if (errCode) throw new FS.ErrnoError(errCode);
          if (!parent.node_ops.mknod) throw new FS.ErrnoError(63);
          return parent.node_ops.mknod(parent, name2, mode, dev);
        }, statfs(path) {
          return FS.statfsNode(FS.lookupPath(path, { follow: true }).node);
        }, statfsStream(stream) {
          return FS.statfsNode(stream.node);
        }, statfsNode(node) {
          var rtn = { bsize: 4096, frsize: 4096, blocks: 1e6, bfree: 5e5, bavail: 5e5, files: FS.nextInode, ffree: FS.nextInode - 1, fsid: 42, flags: 2, namelen: 255 };
          if (node.node_ops.statfs) Object.assign(rtn, node.node_ops.statfs(node.mount.opts.root));
          return rtn;
        }, create(path, mode = 438) {
          mode &= 4095;
          mode |= 32768;
          return FS.mknod(path, mode, 0);
        }, mkdir(path, mode = 511) {
          mode &= 1023;
          mode |= 16384;
          return FS.mknod(path, mode, 0);
        }, mkdirTree(path, mode = 511) {
          var dirs = path.split("/");
          var d = "";
          for (var dir of dirs) {
            if (!dir) continue;
            if (d || PATH.isAbs(path)) d += "/";
            d += dir;
            try {
              FS.mkdir(d, mode);
            } catch (e) {
              if (e.errno != 20) throw e;
            }
          }
        }, mkdev(path, mode, dev) {
          if (typeof dev === "undefined") {
            dev = mode;
            mode = 438;
          }
          mode |= 8192;
          return FS.mknod(path, mode, dev);
        }, symlink(oldpath, newpath) {
          if (!PATH_FS.resolve(oldpath)) throw new FS.ErrnoError(44);
          var lookup2 = FS.lookupPath(newpath, { parent: true });
          var parent = lookup2.node;
          if (!parent) throw new FS.ErrnoError(44);
          var newname = PATH.basename(newpath);
          var errCode = FS.mayCreate(parent, newname);
          if (errCode) throw new FS.ErrnoError(errCode);
          if (!parent.node_ops.symlink) throw new FS.ErrnoError(63);
          return parent.node_ops.symlink(parent, newname, oldpath);
        }, link(oldpath, newpath, flags) {
          var lookup2 = FS.lookupPath(newpath, { parent: true });
          var parent = lookup2.node;
          if (!parent) throw new FS.ErrnoError(44);
          var newname = PATH.basename(newpath);
          var errCode = FS.mayCreate(parent, newname);
          if (errCode) throw new FS.ErrnoError(errCode);
          if (!parent.node_ops.link) throw new FS.ErrnoError(34);
          return parent.node_ops.link(parent, newname, oldpath, flags);
        }, rename(old_path, new_path) {
          var old_dirname = PATH.dirname(old_path);
          var new_dirname = PATH.dirname(new_path);
          var old_name = PATH.basename(old_path);
          var new_name = PATH.basename(new_path);
          var lookup2, old_dir, new_dir;
          lookup2 = FS.lookupPath(old_path, { parent: true });
          old_dir = lookup2.node;
          lookup2 = FS.lookupPath(new_path, { parent: true });
          new_dir = lookup2.node;
          if (!old_dir || !new_dir) throw new FS.ErrnoError(44);
          if (old_dir.mount !== new_dir.mount) throw new FS.ErrnoError(75);
          var old_node = FS.lookupNode(old_dir, old_name);
          var relative = PATH_FS.relative(old_path, new_dirname);
          if (relative.charAt(0) !== ".") throw new FS.ErrnoError(28);
          relative = PATH_FS.relative(new_path, old_dirname);
          if (relative.charAt(0) !== ".") throw new FS.ErrnoError(55);
          var new_node;
          try {
            new_node = FS.lookupNode(new_dir, new_name);
          } catch (e) {
          }
          if (old_node === new_node) return;
          var isdir = FS.isDir(old_node.mode);
          var errCode = FS.mayDelete(old_dir, old_name, isdir);
          if (errCode) throw new FS.ErrnoError(errCode);
          errCode = new_node ? FS.mayDelete(new_dir, new_name, isdir) : FS.mayCreate(new_dir, new_name);
          if (errCode) throw new FS.ErrnoError(errCode);
          if (!old_dir.node_ops.rename) throw new FS.ErrnoError(63);
          if (FS.isMountpoint(old_node) || new_node && FS.isMountpoint(new_node)) throw new FS.ErrnoError(10);
          if (new_dir !== old_dir) {
            errCode = FS.nodePermissions(old_dir, "w");
            if (errCode) throw new FS.ErrnoError(errCode);
          }
          FS.hashRemoveNode(old_node);
          try {
            old_dir.node_ops.rename(old_node, new_dir, new_name);
            if (new_node) FS.hashRemoveNode(new_node);
            old_node.parent = new_dir;
          } catch (e) {
            throw e;
          } finally {
            FS.hashAddNode(old_node);
          }
        }, rmdir(path) {
          var lookup2 = FS.lookupPath(path, { parent: true });
          var parent = lookup2.node;
          var name2 = PATH.basename(path);
          var node = FS.lookupNode(parent, name2);
          var errCode = FS.mayDelete(parent, name2, true);
          if (errCode) throw new FS.ErrnoError(errCode);
          if (!parent.node_ops.rmdir) throw new FS.ErrnoError(63);
          if (FS.isMountpoint(node)) throw new FS.ErrnoError(10);
          parent.node_ops.rmdir(parent, name2);
          FS.destroyNode(node);
        }, readdir(path) {
          var lookup2 = FS.lookupPath(path, { follow: true });
          var node = lookup2.node;
          var readdir = FS.checkOpExists(node.node_ops.readdir, 54);
          return readdir(node);
        }, unlink(path) {
          var lookup2 = FS.lookupPath(path, { parent: true });
          var parent = lookup2.node;
          if (!parent) throw new FS.ErrnoError(44);
          var name2 = PATH.basename(path);
          var node = FS.lookupNode(parent, name2);
          var errCode = FS.mayDelete(parent, name2, false);
          if (errCode) throw new FS.ErrnoError(errCode);
          if (!parent.node_ops.unlink) throw new FS.ErrnoError(63);
          if (FS.isMountpoint(node)) throw new FS.ErrnoError(10);
          parent.node_ops.unlink(parent, name2);
          FS.destroyNode(node);
        }, readlink(path) {
          var lookup2 = FS.lookupPath(path);
          var link = lookup2.node;
          if (!link) throw new FS.ErrnoError(44);
          if (!link.node_ops.readlink) throw new FS.ErrnoError(28);
          return link.node_ops.readlink(link);
        }, stat(path, dontFollow = false) {
          var lookup2 = FS.lookupPath(path, { follow: !dontFollow });
          var node = lookup2.node;
          var getattr = FS.checkOpExists(node.node_ops.getattr, 63);
          return getattr(node);
        }, fstat(fd2) {
          var stream = FS.getStreamChecked(fd2);
          var node = stream.node;
          var getattr = stream.stream_ops.getattr;
          var arg = getattr ? stream : node;
          getattr ??= node.node_ops.getattr;
          FS.checkOpExists(getattr, 63);
          return getattr(arg);
        }, lstat(path) {
          return FS.stat(path, true);
        }, doChmod(stream, node, mode, dontFollow = false) {
          FS.doSetAttr(stream, node, { mode: mode & 4095 | node.mode & -4096, ctime: Date.now(), dontFollow });
        }, chmod(path, mode, dontFollow = false) {
          var node;
          if (typeof path === "string") {
            var lookup2 = FS.lookupPath(path, { follow: !dontFollow });
            node = lookup2.node;
          } else node = path;
          FS.doChmod(null, node, mode, dontFollow);
        }, lchmod(path, mode) {
          FS.chmod(path, mode, true);
        }, fchmod(fd2, mode) {
          var stream = FS.getStreamChecked(fd2);
          FS.doChmod(stream, stream.node, mode, false);
        }, doChown(stream, node, dontFollow = false) {
          FS.doSetAttr(stream, node, { timestamp: Date.now(), dontFollow });
        }, chown(path, uid, gid, dontFollow = false) {
          var node;
          if (typeof path === "string") {
            var lookup2 = FS.lookupPath(path, { follow: !dontFollow });
            node = lookup2.node;
          } else node = path;
          FS.doChown(null, node, dontFollow);
        }, lchown(path, uid, gid) {
          FS.chown(path, uid, gid, true);
        }, fchown(fd2, uid, gid) {
          var stream = FS.getStreamChecked(fd2);
          FS.doChown(stream, stream.node, false);
        }, doTruncate(stream, node, len) {
          if (FS.isDir(node.mode)) throw new FS.ErrnoError(31);
          if (!FS.isFile(node.mode)) throw new FS.ErrnoError(28);
          var errCode = FS.nodePermissions(node, "w");
          if (errCode) throw new FS.ErrnoError(errCode);
          FS.doSetAttr(stream, node, { size: len, timestamp: Date.now() });
        }, truncate(path, len) {
          if (len < 0) throw new FS.ErrnoError(28);
          var node;
          if (typeof path === "string") {
            var lookup2 = FS.lookupPath(path, { follow: true });
            node = lookup2.node;
          } else node = path;
          FS.doTruncate(null, node, len);
        }, ftruncate(fd2, len) {
          var stream = FS.getStreamChecked(fd2);
          if (len < 0 || (stream.flags & 2097155) === 0) throw new FS.ErrnoError(28);
          FS.doTruncate(stream, stream.node, len);
        }, utime(path, atime, mtime, dontFollow = false) {
          var lookup2 = FS.lookupPath(path, { follow: !dontFollow });
          FS.doSetAttr(null, lookup2.node, { atime, mtime, dontFollow });
        }, open(path, flags, mode = 438) {
          if (path === "") throw new FS.ErrnoError(44);
          flags = FS_modeStringToFlags(flags);
          if (flags & 64) mode = mode & 4095 | 32768;
          else mode = 0;
          var node;
          var isDirPath;
          if (typeof path === "object") node = path;
          else {
            isDirPath = path.endsWith("/");
            var lookup2 = FS.lookupPath(path, { follow: !(flags & 131072), noent_okay: true });
            node = lookup2.node;
            path = lookup2.path;
          }
          var created = false;
          if (flags & 64) if (node) {
            if (flags & 128) throw new FS.ErrnoError(20);
          } else if (isDirPath) throw new FS.ErrnoError(31);
          else {
            node = FS.mknod(path, mode | 511, 0);
            created = true;
          }
          if (!node) throw new FS.ErrnoError(44);
          if (FS.isChrdev(node.mode)) flags &= -513;
          if (flags & 65536 && !FS.isDir(node.mode)) throw new FS.ErrnoError(54);
          if (!created) {
            var errCode = FS.mayOpen(node, flags);
            if (errCode) throw new FS.ErrnoError(errCode);
          }
          if (flags & 512 && !created) FS.truncate(node, 0);
          flags &= -131713;
          var stream = FS.createStream({ node, path: FS.getPath(node), flags, seekable: true, position: 0, stream_ops: node.stream_ops, ungotten: [], error: false });
          if (stream.stream_ops.open) stream.stream_ops.open(stream);
          if (created) FS.chmod(node, mode & 511);
          return stream;
        }, close(stream) {
          if (FS.isClosed(stream)) throw new FS.ErrnoError(8);
          if (stream.getdents) stream.getdents = null;
          stream.node?.notifyListeners(32);
          try {
            if (stream.stream_ops.close) stream.stream_ops.close(stream);
          } catch (e) {
            throw e;
          } finally {
            FS.closeStream(stream.fd);
          }
          stream.fd = null;
        }, isClosed(stream) {
          return stream.fd === null;
        }, llseek(stream, offset, whence) {
          if (FS.isClosed(stream)) throw new FS.ErrnoError(8);
          if (!stream.seekable || !stream.stream_ops.llseek) throw new FS.ErrnoError(70);
          if (whence != 0 && whence != 1 && whence != 2) throw new FS.ErrnoError(28);
          stream.position = stream.stream_ops.llseek(stream, offset, whence);
          stream.ungotten = [];
          return stream.position;
        }, read(stream, buffer, offset, length, position) {
          if (length < 0 || position < 0) throw new FS.ErrnoError(28);
          if (FS.isClosed(stream)) throw new FS.ErrnoError(8);
          if ((stream.flags & 2097155) === 1) throw new FS.ErrnoError(8);
          if (FS.isDir(stream.node.mode)) throw new FS.ErrnoError(31);
          if (!stream.stream_ops.read) throw new FS.ErrnoError(28);
          var seeking = typeof position !== "undefined";
          if (!seeking) position = stream.position;
          else if (!stream.seekable) throw new FS.ErrnoError(70);
          var bytesRead = stream.stream_ops.read(stream, buffer, offset, length, position);
          if (!seeking) stream.position += bytesRead;
          return bytesRead;
        }, write(stream, buffer, offset, length, position, canOwn) {
          if (length < 0 || position < 0) throw new FS.ErrnoError(28);
          if (FS.isClosed(stream)) throw new FS.ErrnoError(8);
          if ((stream.flags & 2097155) === 0) throw new FS.ErrnoError(8);
          if (FS.isDir(stream.node.mode)) throw new FS.ErrnoError(31);
          if (!stream.stream_ops.write) throw new FS.ErrnoError(28);
          if (stream.seekable && stream.flags & 1024) FS.llseek(stream, 0, 2);
          var seeking = typeof position !== "undefined";
          if (!seeking) position = stream.position;
          else if (!stream.seekable) throw new FS.ErrnoError(70);
          var bytesWritten = stream.stream_ops.write(stream, buffer, offset, length, position, canOwn);
          if (!seeking) stream.position += bytesWritten;
          return bytesWritten;
        }, mmap(stream, length, position, prot, flags) {
          if (prot & 2 && !(flags & 2) && (stream.flags & 2097155) !== 2) throw new FS.ErrnoError(2);
          if ((stream.flags & 2097155) === 1) throw new FS.ErrnoError(2);
          if (!stream.stream_ops.mmap) throw new FS.ErrnoError(43);
          if (!length) throw new FS.ErrnoError(28);
          return stream.stream_ops.mmap(stream, length, position, prot, flags);
        }, msync(stream, buffer, offset, length, mmapFlags) {
          if (!stream.stream_ops.msync) return 0;
          return stream.stream_ops.msync(stream, buffer, offset, length, mmapFlags);
        }, ioctl(stream, cmd, arg) {
          if (!stream.stream_ops.ioctl) throw new FS.ErrnoError(59);
          return stream.stream_ops.ioctl(stream, cmd, arg);
        }, readFile(path, opts = {}) {
          opts.flags ??= 0;
          opts.encoding ??= "binary";
          if (opts.encoding !== "utf8" && opts.encoding !== "binary") abort(`Invalid encoding type "${opts.encoding}"`);
          var stream = FS.open(path, opts.flags);
          var stat = FS.stat(path);
          var length = stat.size;
          var buf = new Uint8Array(length);
          FS.read(stream, buf, 0, length, 0);
          if (opts.encoding === "utf8") buf = UTF8ArrayToString(buf);
          FS.close(stream);
          return buf;
        }, writeFile(path, data, opts = {}) {
          opts.flags ??= 577;
          var stream = FS.open(path, opts.flags, opts.mode);
          data = FS_fileDataToTypedArray(data);
          FS.write(stream, data, 0, data.byteLength, void 0, opts.canOwn);
          FS.close(stream);
        }, cwd: () => FS.currentPath, chdir(path) {
          var lookup2 = FS.lookupPath(path, { follow: true });
          if (lookup2.node === null) throw new FS.ErrnoError(44);
          if (!FS.isDir(lookup2.node.mode)) throw new FS.ErrnoError(54);
          var errCode = FS.nodePermissions(lookup2.node, "x");
          if (errCode) throw new FS.ErrnoError(errCode);
          FS.currentPath = lookup2.path;
        }, createDefaultDirectories() {
          FS.mkdir("/tmp");
          FS.mkdir("/home");
          FS.mkdir("/home/web_user");
        }, createDefaultDevices() {
          FS.mkdir("/dev");
          FS.registerDevice(FS.makedev(1, 3), { read: () => 0, write: (stream, buffer, offset, length) => length, llseek: () => 0 });
          FS.mkdev("/dev/null", FS.makedev(1, 3));
          TTY.register(FS.makedev(5, 0), TTY.default_tty_ops);
          TTY.register(FS.makedev(6, 0), TTY.default_tty1_ops);
          FS.mkdev("/dev/tty", FS.makedev(5, 0));
          FS.mkdev("/dev/tty1", FS.makedev(6, 0));
          var randomBuffer = new Uint8Array(1024), randomLeft = 0;
          var randomByte = () => {
            if (!randomLeft) {
              randomFill(randomBuffer);
              randomLeft = randomBuffer.byteLength;
            }
            return randomBuffer[--randomLeft];
          };
          FS.createDevice("/dev", "random", randomByte);
          FS.createDevice("/dev", "urandom", randomByte);
          FS.mkdir("/dev/shm");
          FS.mkdir("/dev/shm/tmp");
        }, createSpecialDirectories() {
          FS.mkdir("/proc");
          var proc_self = FS.mkdir("/proc/self");
          FS.mkdir("/proc/self/fd");
          FS.mount({ mount() {
            var node = FS.createNode(proc_self, "fd", 16895, 73);
            node.stream_ops = { llseek: MEMFS.stream_ops.llseek };
            node.node_ops = { lookup(parent, name2) {
              var fd2 = +name2;
              var stream = FS.getStreamChecked(fd2);
              var ret = { parent: null, mount: { mountpoint: "fake" }, node_ops: { readlink: () => stream.path }, id: fd2 + 1 };
              ret.parent = ret;
              return ret;
            }, readdir() {
              return Array.from(FS.streams.entries()).filter(([k, v]) => v).map(([k, v]) => k.toString());
            } };
            return node;
          } }, {}, "/proc/self/fd");
        }, createStandardStreams(input, output2, error) {
          if (input) FS.createDevice("/dev", "stdin", input);
          else FS.symlink("/dev/tty", "/dev/stdin");
          if (output2) FS.createDevice("/dev", "stdout", null, output2);
          else FS.symlink("/dev/tty", "/dev/stdout");
          if (error) FS.createDevice("/dev", "stderr", null, error);
          else FS.symlink("/dev/tty1", "/dev/stderr");
          FS.open("/dev/stdin", 0);
          FS.open("/dev/stdout", 1);
          FS.open("/dev/stderr", 1);
        }, staticInit() {
          FS.nameTable.length = 4096;
          FS.mount(MEMFS, {}, "/");
          FS.createDefaultDirectories();
          FS.createDefaultDevices();
          FS.createSpecialDirectories();
        }, init(input, output2, error) {
          FS.initialized = true;
          input ??= Module["stdin"];
          output2 ??= Module["stdout"];
          error ??= Module["stderr"];
          FS.createStandardStreams(input, output2, error);
        }, quit() {
          FS.initialized = false;
          for (var stream of FS.streams) if (stream) FS.close(stream);
        }, analyzePath(path, dontResolveLastLink = false) {
          try {
            var lookup2 = FS.lookupPath(path, { follow: !dontResolveLastLink });
            path = lookup2.path;
          } catch (e) {
          }
          var ret = { isRoot: false, exists: false, error: 0, name: null, path: null, object: null, parentExists: false, parentPath: null, parentObject: null };
          try {
            lookup2 = FS.lookupPath(path, { parent: true });
            ret.parentExists = true;
            ret.parentPath = lookup2.path;
            ret.parentObject = lookup2.node;
            ret.name = PATH.basename(path);
            lookup2 = FS.lookupPath(path, { follow: !dontResolveLastLink });
            ret.exists = true;
            ret.path = lookup2.path;
            ret.object = lookup2.node;
            ret.name = lookup2.node.name;
            ret.isRoot = lookup2.path === "/";
          } catch (e) {
            ret.error = e.errno;
          }
          return ret;
        }, createPath(parent, path, canRead, canWrite) {
          parent = typeof parent === "string" ? parent : FS.getPath(parent);
          var parts = path.split("/").reverse();
          while (parts.length) {
            var part = parts.pop();
            if (!part) continue;
            var current = PATH.join2(parent, part);
            try {
              FS.mkdir(current);
            } catch (e) {
              if (e.errno != 20) throw e;
            }
            parent = current;
          }
          return current;
        }, createFile(parent, name2, properties, canRead, canWrite) {
          var path = PATH.join2(typeof parent === "string" ? parent : FS.getPath(parent), name2);
          var mode = FS_getMode(canRead, canWrite);
          return FS.create(path, mode);
        }, createDataFile(parent, name2, data, canRead, canWrite, canOwn) {
          var path = name2;
          if (parent) {
            parent = typeof parent === "string" ? parent : FS.getPath(parent);
            path = name2 ? PATH.join2(parent, name2) : parent;
          }
          var mode = FS_getMode(canRead, canWrite);
          var node = FS.create(path, mode);
          if (data) {
            data = FS_fileDataToTypedArray(data);
            FS.chmod(node, mode | 146);
            var stream = FS.open(node, 577);
            FS.write(stream, data, 0, data.length, 0, canOwn);
            FS.close(stream);
            FS.chmod(node, mode);
          }
        }, createDevice(parent, name2, input, output2) {
          var path = PATH.join2(typeof parent === "string" ? parent : FS.getPath(parent), name2);
          var mode = FS_getMode(!!input, !!output2);
          FS.createDevice.major ??= 64;
          var dev = FS.makedev(FS.createDevice.major++, 0);
          FS.registerDevice(dev, { open(stream) {
            stream.seekable = false;
          }, close(stream) {
            if (output2?.buffer?.length) output2(10);
          }, read(stream, buffer, offset, length, pos) {
            var bytesRead = 0;
            for (var i2 = 0; i2 < length; i2++) {
              var result;
              try {
                result = input();
              } catch (e) {
                throw new FS.ErrnoError(29);
              }
              if (result === void 0 && !bytesRead) throw new FS.ErrnoError(6);
              if (result === null || result === void 0) break;
              bytesRead++;
              buffer[offset + i2] = result;
            }
            if (bytesRead) stream.node.atime = Date.now();
            return bytesRead;
          }, write(stream, buffer, offset, length, pos) {
            for (var i2 = 0; i2 < length; i2++) try {
              output2(buffer[offset + i2]);
            } catch (e) {
              throw new FS.ErrnoError(29);
            }
            if (length) stream.node.mtime = stream.node.ctime = Date.now();
            return i2;
          } });
          return FS.mkdev(path, mode, dev);
        }, forceLoadFile(obj) {
          if (obj.isDevice || obj.isFolder || obj.link || obj.contents) return true;
          if (globalThis.XMLHttpRequest) abort("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");
          else try {
            obj.contents = readBinary(obj.url);
          } catch (e) {
            throw new FS.ErrnoError(29);
          }
        }, createLazyFile(parent, name2, url, canRead, canWrite) {
          class LazyUint8Array {
            lengthKnown = false;
            chunks = [];
            get(idx) {
              if (idx > this.length - 1 || idx < 0) return;
              var chunkOffset = idx % this.chunkSize;
              var chunkNum = idx / this.chunkSize | 0;
              return this.getter(chunkNum)[chunkOffset];
            }
            setDataGetter(getter) {
              this.getter = getter;
            }
            cacheLength() {
              var xhr = new XMLHttpRequest();
              xhr.open("HEAD", url, false);
              xhr.send(null);
              if (!(xhr.status >= 200 && xhr.status < 300 || xhr.status === 304)) abort(`Couldn't load ${url}. Status: ${xhr.status}`);
              var datalength = Number(xhr.getResponseHeader("Content-length"));
              var header;
              var hasByteServing = (header = xhr.getResponseHeader("Accept-Ranges")) && header === "bytes";
              var usesGzip = (header = xhr.getResponseHeader("Content-Encoding")) && header === "gzip";
              var chunkSize = 1048576;
              if (!hasByteServing) chunkSize = datalength;
              var doXHR = (from, to) => {
                if (from > to) abort(`invalid range (${from}, ${to}) or no bytes requested!`);
                if (to > datalength - 1) abort(`only ${datalength} bytes available! programmer error!`);
                var xhr2 = new XMLHttpRequest();
                xhr2.open("GET", url, false);
                if (datalength !== chunkSize) xhr2.setRequestHeader("Range", `bytes=${from}-${to}`);
                xhr2.responseType = "arraybuffer";
                if (xhr2.overrideMimeType) xhr2.overrideMimeType("text/plain; charset=x-user-defined");
                xhr2.send(null);
                if (!(xhr2.status >= 200 && xhr2.status < 300 || xhr2.status === 304)) abort(`Couldn't load ${url}. Status: ${xhr2.status}`);
                if (xhr2.response !== void 0) return new Uint8Array(xhr2.response || []);
                return intArrayFromString(xhr2.responseText ?? "", true);
              };
              var lazyArray2 = this;
              lazyArray2.setDataGetter((chunkNum) => {
                var start = chunkNum * chunkSize;
                var end = (chunkNum + 1) * chunkSize - 1;
                end = Math.min(end, datalength - 1);
                if (typeof lazyArray2.chunks[chunkNum] === "undefined") lazyArray2.chunks[chunkNum] = doXHR(start, end);
                if (typeof lazyArray2.chunks[chunkNum] === "undefined") abort("doXHR failed!");
                return lazyArray2.chunks[chunkNum];
              });
              if (usesGzip || !datalength) {
                chunkSize = datalength = 1;
                datalength = this.getter(0).length;
                chunkSize = datalength;
                out("LazyFiles on gzip forces download of the whole file when length is accessed");
              }
              this._length = datalength;
              this._chunkSize = chunkSize;
              this.lengthKnown = true;
            }
            get length() {
              if (!this.lengthKnown) this.cacheLength();
              return this._length;
            }
            get chunkSize() {
              if (!this.lengthKnown) this.cacheLength();
              return this._chunkSize;
            }
          }
          if (globalThis.XMLHttpRequest) {
            if (!ENVIRONMENT_IS_WORKER) abort("Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc");
            var lazyArray = new LazyUint8Array();
            var properties = { isDevice: false, contents: lazyArray };
          } else properties = { isDevice: false, url };
          var node = FS.createFile(parent, name2, properties, canRead, canWrite);
          if (properties.contents) node.contents = properties.contents;
          else if (properties.url) {
            node.contents = null;
            node.url = properties.url;
          }
          Object.defineProperties(node, { usedBytes: { get: function() {
            return this.contents.length;
          } } });
          var stream_ops = {};
          for (const [key2, fn] of Object.entries(node.stream_ops)) stream_ops[key2] = (...args) => {
            FS.forceLoadFile(node);
            return fn(...args);
          };
          function writeChunks(stream, buffer, offset, length, position) {
            var contents = stream.node.contents;
            if (position >= contents.length) return 0;
            var size = Math.min(contents.length - position, length);
            if (contents.slice) for (var i2 = 0; i2 < size; i2++) buffer[offset + i2] = contents[position + i2];
            else for (i2 = 0; i2 < size; i2++) buffer[offset + i2] = contents.get(position + i2);
            return size;
          }
          stream_ops.read = (stream, buffer, offset, length, position) => {
            FS.forceLoadFile(node);
            return writeChunks(stream, buffer, offset, length, position);
          };
          stream_ops.mmap = (stream, length, position) => {
            FS.forceLoadFile(node);
            var ptr = mmapAlloc(length);
            if (!ptr) throw new FS.ErrnoError(48);
            writeChunks(stream, HEAP8, ptr, length, position);
            return { ptr, allocated: true };
          };
          node.stream_ops = stream_ops;
          return node;
        } };
        var HEAP16;
        var HEAP64;
        var UTF8ToString_cache = {};
        var UTF8ToString = (ptr, maxBytesToRead, ignoreNul) => {
          ptr >>>= 0;
          var useCache = maxBytesToRead == null && ptr >= 1024 && ptr < 1242560;
          if (useCache) {
            var rtn = UTF8ToString_cache[ptr];
            if (rtn != null) return rtn;
          }
          rtn = ptr ? UTF8ArrayToString(HEAPU8, ptr, maxBytesToRead, ignoreNul) : "";
          if (useCache) UTF8ToString_cache[ptr] = rtn;
          return rtn;
        };
        var SYSCALLS = { currentUmask: 18, calculateAt(dirfd, path, allowEmpty = false) {
          if (PATH.isAbs(path)) return path;
          var dir;
          if (dirfd === -100) dir = FS.cwd();
          else {
            var dirstream = SYSCALLS.getStreamFromFD(dirfd);
            dir = dirstream.path;
          }
          if (path.length == 0) {
            if (!allowEmpty) throw new FS.ErrnoError(44);
            return dir;
          }
          return dir + "/" + path;
        }, writeStat(buf, stat) {
          HEAPU32[buf >>> 2 >>> 0] = stat.dev;
          HEAPU32[buf + 4 >>> 2 >>> 0] = stat.mode;
          HEAPU32[buf + 8 >>> 2 >>> 0] = stat.nlink;
          HEAPU32[buf + 12 >>> 2 >>> 0] = stat.uid;
          HEAPU32[buf + 16 >>> 2 >>> 0] = stat.gid;
          HEAPU32[buf + 20 >>> 2 >>> 0] = stat.rdev;
          HEAP64[buf + 24 >>> 3 >>> 0] = BigInt(stat.size);
          HEAP32[buf + 32 >>> 2 >>> 0] = 4096;
          HEAP32[buf + 36 >>> 2 >>> 0] = stat.blocks;
          var atime = stat.atime.getTime();
          var mtime = stat.mtime.getTime();
          var ctime = stat.ctime.getTime();
          HEAP64[buf + 40 >>> 3 >>> 0] = BigInt(Math.floor(atime / 1e3));
          HEAPU32[buf + 48 >>> 2 >>> 0] = atime % 1e3 * 1e3 * 1e3;
          HEAP64[buf + 56 >>> 3 >>> 0] = BigInt(Math.floor(mtime / 1e3));
          HEAPU32[buf + 64 >>> 2 >>> 0] = mtime % 1e3 * 1e3 * 1e3;
          HEAP64[buf + 72 >>> 3 >>> 0] = BigInt(Math.floor(ctime / 1e3));
          HEAPU32[buf + 80 >>> 2 >>> 0] = ctime % 1e3 * 1e3 * 1e3;
          HEAP64[buf + 88 >>> 3 >>> 0] = BigInt(stat.ino);
          return 0;
        }, writeStatFs(buf, stats2) {
          HEAPU32[buf + 4 >>> 2 >>> 0] = stats2.bsize;
          HEAPU32[buf + 60 >>> 2 >>> 0] = stats2.bsize;
          HEAP64[buf + 8 >>> 3 >>> 0] = BigInt(stats2.blocks);
          HEAP64[buf + 16 >>> 3 >>> 0] = BigInt(stats2.bfree);
          HEAP64[buf + 24 >>> 3 >>> 0] = BigInt(stats2.bavail);
          HEAP64[buf + 32 >>> 3 >>> 0] = BigInt(stats2.files);
          HEAP64[buf + 40 >>> 3 >>> 0] = BigInt(stats2.ffree);
          HEAPU32[buf + 48 >>> 2 >>> 0] = stats2.fsid;
          HEAPU32[buf + 64 >>> 2 >>> 0] = stats2.flags;
          HEAPU32[buf + 56 >>> 2 >>> 0] = stats2.namelen;
        }, doMsync(addr, stream, len, flags, offset) {
          if (!FS.isFile(stream.node.mode)) throw new FS.ErrnoError(43);
          if (flags & 2) return 0;
          var buffer = HEAPU8.subarray(addr >>> 0, addr + len >>> 0);
          FS.msync(stream, buffer, offset, len, flags);
        }, getStreamFromFD(fd2) {
          var stream = FS.getStreamChecked(fd2);
          return stream;
        }, varargs: void 0, getStr(ptr) {
          var ret = UTF8ToString(ptr);
          return ret;
        } };
        var syscallGetVarargI = () => {
          var ret = HEAP32[+SYSCALLS.varargs >>> 2 >>> 0];
          SYSCALLS.varargs += 4;
          return ret;
        };
        var AsciiToString_cache = {};
        var AsciiToString = (ptr) => {
          ptr >>>= 0;
          var origPtr = ptr;
          var useCache = ptr >= 1024 && ptr < 1242560;
          if (useCache) {
            var rtn = AsciiToString_cache[origPtr];
            if (rtn != null) return rtn;
          }
          var str3 = "";
          while (1) {
            var ch = HEAPU8[ptr++ >>> 0];
            if (!ch) break;
            str3 += String.fromCharCode(ch);
          }
          if (useCache) AsciiToString_cache[origPtr] = str3;
          return str3;
        };
        var HEAPU16;
        var HEAPU64;
        var integerReadValueFromPointer = (name2, width, signed) => {
          switch (width) {
            case 1:
              return signed ? (pointer) => HEAP8[pointer >>> 0] : (pointer) => HEAPU8[pointer >>> 0];
            case 2:
              return signed ? (pointer) => HEAP16[pointer >>> 1 >>> 0] : (pointer) => HEAPU16[pointer >>> 1 >>> 0];
            case 4:
              return signed ? (pointer) => HEAP32[pointer >>> 2 >>> 0] : (pointer) => HEAPU32[pointer >>> 2 >>> 0];
            case 8:
              return signed ? (pointer) => HEAP64[pointer >>> 3 >>> 0] : (pointer) => HEAPU64[pointer >>> 3 >>> 0];
            default:
              throw new TypeError(`invalid integer width (${width}): ${name2}`);
          }
        };
        var awaitingDependencies = {};
        var registeredTypes = {};
        class BindingError extends Error {
          constructor(message) {
            super(message);
            this.name = "BindingError";
          }
        }
        var throwBindingError = (message) => {
          throw new BindingError(message);
        };
        var typeDependencies = {};
        function sharedRegisterType(typeID, registeredInstance, options = {}) {
          var name2 = registeredInstance.name;
          if (!typeID) throwBindingError(`type "${name2}" must have a positive integer typeid pointer`);
          if (registeredTypes[typeID]) if (options.ignoreDuplicateRegistrations) return;
          else throwBindingError(`Cannot register type '${name2}' twice`);
          registeredTypes[typeID] = registeredInstance;
          delete typeDependencies[typeID];
          if (awaitingDependencies[typeID]) {
            var callbacks = awaitingDependencies[typeID];
            delete awaitingDependencies[typeID];
            callbacks.forEach((cb) => cb());
          }
        }
        function registerType(typeID, registeredInstance, options = {}) {
          return sharedRegisterType(typeID, registeredInstance, options);
        }
        var finalizationRegistry = false;
        var detachFinalizer = () => {
        };
        var runDestructor = ($$) => {
          if ($$.smartPtr) $$.smartPtrType.rawDestructor($$.smartPtr);
          else $$.ptrType.registeredClass.rawDestructor($$.ptr);
        };
        var releaseClassHandle = ($$) => {
          $$.count.value -= 1;
          var toDelete = 0 === $$.count.value;
          if (toDelete) runDestructor($$);
        };
        var attachFinalizer = (handle) => {
          if (!globalThis.FinalizationRegistry) {
            attachFinalizer = (handle2) => handle2;
            return handle;
          }
          finalizationRegistry = new FinalizationRegistry((info) => {
            releaseClassHandle(info.$$);
          });
          attachFinalizer = (handle2) => {
            var $$ = handle2.$$;
            var hasSmartPtr = !!$$.smartPtr;
            if (hasSmartPtr) {
              var info = { $$ };
              finalizationRegistry.register(handle2, info, handle2);
            }
            return handle2;
          };
          detachFinalizer = (handle2) => finalizationRegistry.unregister(handle2);
          return attachFinalizer(handle);
        };
        var deletionQueue = [];
        var flushPendingDeletes = () => {
          while (deletionQueue.length) {
            var obj = deletionQueue.pop();
            obj.$$.deleteScheduled = false;
            obj["delete"]();
          }
        };
        var shallowCopyInternalPointer = (o) => ({ count: o.count, deleteScheduled: o.deleteScheduled, preservePointerOnDelete: o.preservePointerOnDelete, ptr: o.ptr, ptrType: o.ptrType, smartPtr: o.smartPtr, smartPtrType: o.smartPtrType });
        var throwInstanceAlreadyDeleted = (obj) => {
          throwBindingError((function(handle) {
            return handle.$$.ptrType.registeredClass.name;
          })(obj) + " instance already deleted");
        };
        function ClassHandle() {
        }
        function RegisteredClass(name2, constructor, instancePrototype, rawDestructor, baseClass, getActualType, upcast, downcast) {
          this.name = name2;
          this.constructor = constructor;
          this.instancePrototype = instancePrototype;
          this.rawDestructor = rawDestructor;
          this.baseClass = baseClass;
          this.getActualType = getActualType;
          this.upcast = upcast;
          this.downcast = downcast;
          this.pureVirtualFunctions = [];
        }
        var embindRepr = (v) => {
          if (v === null) return "null";
          var t = typeof v;
          if (t === "object" || t === "array" || t === "function") return v.toString();
          else return "" + v;
        };
        var upcastPointer = (ptr, ptrClass, desiredClass) => {
          while (ptrClass !== desiredClass) {
            if (!ptrClass.upcast) throwBindingError(`Expected null or instance of ${desiredClass.name}, got an instance of ${ptrClass.name}`);
            ptr = ptrClass.upcast(ptr);
            ptrClass = ptrClass.baseClass;
          }
          return ptr;
        };
        function constNoSmartPtrRawPointerToWireType(destructors, handle) {
          if (handle === null) {
            if (this.isReference) throwBindingError(`null is not a valid ${this.name}`);
            return 0;
          }
          if (!handle.$$) throwBindingError(`Cannot pass "${embindRepr(handle)}" as a ${this.name}`);
          if (!handle.$$.ptr) throwBindingError(`Cannot pass deleted object as a pointer of type ${this.name}`);
          var handleClass = handle.$$.ptrType.registeredClass;
          var ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
          return ptr;
        }
        var emval_freelist = [];
        var emval_handles = [0, 1, , 1, null, 1, true, 1, false, 1];
        var Emval = { toValue: (handle) => {
          if (!handle) throwBindingError(`Cannot use deleted val. handle = ${handle}`);
          return emval_handles[handle];
        }, toHandle: (value) => {
          switch (value) {
            case void 0:
              return 2;
            case null:
              return 4;
            case true:
              return 6;
            case false:
              return 8;
            default: {
              const handle = emval_freelist.pop() || emval_handles.length;
              emval_handles[handle] = value;
              emval_handles[handle + 1] = 1;
              return handle;
            }
          }
        } };
        function genericPointerToWireType(destructors, handle) {
          var ptr;
          if (handle === null) {
            if (this.isReference) throwBindingError(`null is not a valid ${this.name}`);
            if (this.isSmartPointer) {
              ptr = this.rawConstructor();
              if (destructors !== null) destructors.push(this.rawDestructor, ptr);
              return ptr;
            } else return 0;
          }
          if (!handle || !handle.$$) throwBindingError(`Cannot pass "${embindRepr(handle)}" as a ${this.name}`);
          if (!handle.$$.ptr) throwBindingError(`Cannot pass deleted object as a pointer of type ${this.name}`);
          if (!this.isConst && handle.$$.ptrType.isConst) throwBindingError(`Cannot convert argument of type ${handle.$$.smartPtrType ? handle.$$.smartPtrType.name : handle.$$.ptrType.name} to parameter type ${this.name}`);
          var handleClass = handle.$$.ptrType.registeredClass;
          ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
          if (this.isSmartPointer) {
            if (void 0 === handle.$$.smartPtr) throwBindingError("Passing raw pointer to smart pointer is illegal");
            switch (this.sharingPolicy) {
              case 0:
                if (handle.$$.smartPtrType === this) ptr = handle.$$.smartPtr;
                else throwBindingError(`Cannot convert argument of type ${handle.$$.smartPtrType ? handle.$$.smartPtrType.name : handle.$$.ptrType.name} to parameter type ${this.name}`);
                break;
              case 1:
                ptr = handle.$$.smartPtr;
                break;
              case 2:
                if (handle.$$.smartPtrType === this) ptr = handle.$$.smartPtr;
                else {
                  var clonedHandle = handle["clone"]();
                  ptr = this.rawShare(ptr, Emval.toHandle(() => clonedHandle["delete"]()));
                  if (destructors !== null) destructors.push(this.rawDestructor, ptr);
                }
                break;
              default:
                throwBindingError("Unsupported sharing policy");
            }
          }
          return ptr;
        }
        var downcastPointer = (ptr, ptrClass, desiredClass) => {
          if (ptrClass === desiredClass) return ptr;
          if (void 0 === desiredClass.baseClass) return null;
          var rv = downcastPointer(ptr, ptrClass, desiredClass.baseClass);
          if (rv === null) return null;
          return desiredClass.downcast(rv);
        };
        var getBasestPointer = (class_, ptr) => {
          if (ptr === void 0) throwBindingError("ptr should not be undefined");
          while (class_.baseClass) {
            ptr = class_.upcast(ptr);
            class_ = class_.baseClass;
          }
          return ptr;
        };
        var registeredInstances = /* @__PURE__ */ new Map();
        var getInheritedInstance = (class_, ptr) => {
          ptr = getBasestPointer(class_, ptr);
          return registeredInstances.get(ptr);
        };
        class InternalError extends Error {
          constructor(message) {
            super(message);
            this.name = "InternalError";
          }
        }
        var throwInternalError = (message) => {
          throw new InternalError(message);
        };
        var makeClassHandle = (prototype, record) => {
          if (!record.ptrType || !record.ptr) throwInternalError("makeClassHandle requires ptr and ptrType");
          var hasSmartPtrType = !!record.smartPtrType;
          var hasSmartPtr = !!record.smartPtr;
          if (hasSmartPtrType !== hasSmartPtr) throwInternalError("Both smartPtrType and smartPtr must be specified");
          record.count = { value: 1 };
          return attachFinalizer(Object.create(prototype, { $$: { value: record, writable: true } }));
        };
        var registeredPointers = {};
        function RegisteredPointer_fromWireType(ptr) {
          var rawPointer = this.getPointee(ptr);
          if (!rawPointer) {
            this.destructor(ptr);
            return null;
          }
          var registeredInstance = getInheritedInstance(this.registeredClass, rawPointer);
          if (void 0 !== registeredInstance) if (0 === registeredInstance.$$.count.value) {
            registeredInstance.$$.ptr = rawPointer;
            registeredInstance.$$.smartPtr = ptr;
            return registeredInstance["clone"]();
          } else {
            var rv = registeredInstance["clone"]();
            this.destructor(ptr);
            return rv;
          }
          function makeDefaultHandle() {
            if (this.isSmartPointer) return makeClassHandle(this.registeredClass.instancePrototype, { ptrType: this.pointeeType, ptr: rawPointer, smartPtrType: this, smartPtr: ptr });
            else return makeClassHandle(this.registeredClass.instancePrototype, { ptrType: this, ptr });
          }
          var actualType = this.registeredClass.getActualType(rawPointer);
          var registeredPointerRecord = registeredPointers[actualType];
          if (!registeredPointerRecord) return makeDefaultHandle.call(this);
          var toType;
          if (this.isConst) toType = registeredPointerRecord.constPointerType;
          else toType = registeredPointerRecord.pointerType;
          var dp = downcastPointer(rawPointer, this.registeredClass, toType.registeredClass);
          if (dp === null) return makeDefaultHandle.call(this);
          if (this.isSmartPointer) return makeClassHandle(toType.registeredClass.instancePrototype, { ptrType: toType, ptr: dp, smartPtrType: this, smartPtr: ptr });
          else return makeClassHandle(toType.registeredClass.instancePrototype, { ptrType: toType, ptr: dp });
        }
        function readPointer(pointer) {
          return this.fromWireType(HEAPU32[pointer >>> 2 >>> 0]);
        }
        function nonConstNoSmartPtrRawPointerToWireType(destructors, handle) {
          if (handle === null) {
            if (this.isReference) throwBindingError(`null is not a valid ${this.name}`);
            return 0;
          }
          if (!handle.$$) throwBindingError(`Cannot pass "${embindRepr(handle)}" as a ${this.name}`);
          if (!handle.$$.ptr) throwBindingError(`Cannot pass deleted object as a pointer of type ${this.name}`);
          if (handle.$$.ptrType.isConst) throwBindingError(`Cannot convert argument of type ${handle.$$.ptrType.name} to parameter type ${this.name}`);
          var handleClass = handle.$$.ptrType.registeredClass;
          var ptr = upcastPointer(handle.$$.ptr, handleClass, this.registeredClass);
          return ptr;
        }
        function RegisteredPointer(name2, registeredClass, isReference, isConst, isSmartPointer, pointeeType, sharingPolicy, rawGetPointee, rawConstructor, rawShare, rawDestructor) {
          this.name = name2;
          this.registeredClass = registeredClass;
          this.isReference = isReference;
          this.isConst = isConst;
          this.isSmartPointer = isSmartPointer;
          this.pointeeType = pointeeType;
          this.sharingPolicy = sharingPolicy;
          this.rawGetPointee = rawGetPointee;
          this.rawConstructor = rawConstructor;
          this.rawShare = rawShare;
          this.rawDestructor = rawDestructor;
          if (!isSmartPointer && registeredClass.baseClass === void 0) if (isConst) this.toWireType = constNoSmartPtrRawPointerToWireType;
          else this.toWireType = nonConstNoSmartPtrRawPointerToWireType;
          else {
            this.toWireType = genericPointerToWireType;
            if (isSmartPointer) this.usesDestructor = true;
          }
        }
        var createNamedFunction = (name2, func) => Object.defineProperty(func, "name", { value: name2 });
        var wasmTableMirror = [];
        var getWasmTableEntry = (funcPtr) => {
          var func = wasmTableMirror[funcPtr];
          if (!func) wasmTableMirror[funcPtr] = func = wasmTable.get(funcPtr);
          return func;
        };
        var dynCall = (sig, ptr, args = []) => {
          var func = getWasmTableEntry(ptr);
          var rtn = func(...args);
          return (function(rtn2) {
            return sig[0] == "p" ? rtn2 >>> 0 : rtn2;
          })(rtn);
        };
        var getDynCaller = (sig, ptr) => (...args) => dynCall(sig, ptr, args);
        var embind__requireFunction = (signature, rawFunction) => {
          signature = AsciiToString(signature);
          var fp = (function() {
            if (signature.includes("p")) return getDynCaller(signature, rawFunction);
            var rtn = getWasmTableEntry(rawFunction);
            return rtn;
          })();
          if (typeof fp !== "function") throwBindingError(`unknown function pointer with signature ${signature}: ${rawFunction}`);
          return fp;
        };
        var ensureOverloadTable = (proto, methodName, humanName) => {
          if (void 0 === proto[methodName].overloadTable) {
            var prevFunc = proto[methodName];
            proto[methodName] = function(...args) {
              if (!proto[methodName].overloadTable[args.length]) throwBindingError(`Function '${humanName}' called with an invalid number of arguments (${args.length}) - expects one of (${proto[methodName].overloadTable})!`);
              return proto[methodName].overloadTable[args.length].apply(this, args);
            };
            proto[methodName].overloadTable = [];
            proto[methodName].overloadTable[prevFunc.argCount] = prevFunc;
          }
        };
        var hasOwn = Object.hasOwn;
        var exposePublicSymbol = (name2, value, numArguments) => {
          if (hasOwn(Module, name2)) {
            if (void 0 === numArguments || void 0 !== Module[name2].overloadTable && void 0 !== Module[name2].overloadTable[numArguments]) throwBindingError(`Cannot register public name '${name2}' twice`);
            ensureOverloadTable(Module, name2, name2);
            if (Module[name2].overloadTable[numArguments]) throwBindingError(`Cannot register multiple overloads of a function with the same number of arguments (${numArguments})!`);
            Module[name2].overloadTable[numArguments] = value;
          } else {
            Module[name2] = value;
            Module[name2].argCount = numArguments;
          }
        };
        var makeLegalFunctionName = (name2) => {
          name2 = name2.replace(/[^a-zA-Z0-9_]/g, "$");
          var f = name2.charCodeAt(0);
          if (f >= 48 && f <= 57) return `_${name2}`;
          return name2;
        };
        var replacePublicSymbol = (name2, value, numArguments) => {
          if (!hasOwn(Module, name2)) throwInternalError("Replacing nonexistent public symbol");
          if (void 0 !== Module[name2].overloadTable && void 0 !== numArguments) Module[name2].overloadTable[numArguments] = value;
          else {
            Module[name2] = value;
            Module[name2].argCount = numArguments;
          }
        };
        class UnboundTypeError extends Error {
        }
        var getTypeName = (typeID) => {
          var ptr = ___getTypeName(typeID);
          var rv = AsciiToString(ptr);
          _free(ptr);
          return rv;
        };
        var throwUnboundTypeError = (message, types) => {
          var unboundTypes = [];
          var seen = {};
          types.forEach(function visit(type) {
            if (seen[type]) return;
            if (registeredTypes[type]) return;
            if (typeDependencies[type]) {
              typeDependencies[type].forEach(visit);
              return;
            }
            unboundTypes.push(type);
            seen[type] = true;
          });
          throw new UnboundTypeError(`${message}: ` + unboundTypes.map(getTypeName).join([", "]));
        };
        var whenDependentTypesAreResolved = (myTypes, dependentTypes, getTypeConverters) => {
          myTypes.forEach((type) => typeDependencies[type] = dependentTypes);
          function onComplete(typeConverters2) {
            var myTypeConverters = getTypeConverters(typeConverters2);
            if (myTypeConverters.length !== myTypes.length) throwInternalError("Mismatched type converter count");
            for (var i2 = 0; i2 < myTypes.length; ++i2) registerType(myTypes[i2], myTypeConverters[i2]);
          }
          var typeConverters = new Array(dependentTypes.length);
          var unregisteredTypes = [];
          var registered = 0;
          for (let [i2, dt] of dependentTypes.entries()) if (registeredTypes[dt]) typeConverters[i2] = registeredTypes[dt];
          else {
            unregisteredTypes.push(dt);
            (awaitingDependencies[dt] ??= []).push(() => {
              typeConverters[i2] = registeredTypes[dt];
              ++registered;
              if (registered === unregisteredTypes.length) onComplete(typeConverters);
            });
          }
          if (0 === unregisteredTypes.length) onComplete(typeConverters);
        };
        function argsUseStackAlloc(argTypes) {
          for (var i2 = 1; i2 < argTypes.length; ++i2) if (argTypes[i2] !== null && argTypes[i2].argStackAlloc) return true;
          return false;
        }
        var runDestructors = (destructors) => {
          while (destructors.length) {
            var ptr = destructors.pop();
            var del = destructors.pop();
            del(ptr);
          }
        };
        var invokerFunctions = { fffn0: function(humanName, throwBindingError2, invoker, fn) {
          return function() {
            invoker(fn);
          };
        }, fffn1: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire) {
          return function(arg0) {
            var arg0Wired = toArg0Wire(null, arg0);
            invoker(fn, arg0Wired);
          };
        }, ftfn0: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire) {
          return function() {
            var rv = invoker(fn);
            var ret = fromRetWire(rv);
            return ret;
          };
        }, ftfn1: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire) {
          return function(arg0) {
            var arg0Wired = toArg0Wire(null, arg0);
            var rv = invoker(fn, arg0Wired);
            var ret = fromRetWire(rv);
            return ret;
          };
        }, ftfn2: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire) {
          return function(arg0, arg1) {
            var arg0Wired = toArg0Wire(null, arg0);
            var arg1Wired = toArg1Wire(null, arg1);
            var rv = invoker(fn, arg0Wired, arg1Wired);
            var ret = fromRetWire(rv);
            return ret;
          };
        }, ftfn3: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire, toArg2Wire) {
          return function(arg0, arg1, arg2) {
            var arg0Wired = toArg0Wire(null, arg0);
            var arg1Wired = toArg1Wire(null, arg1);
            var arg2Wired = toArg2Wire(null, arg2);
            var rv = invoker(fn, arg0Wired, arg1Wired, arg2Wired);
            var ret = fromRetWire(rv);
            return ret;
          };
        }, tffn0: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire) {
          return function() {
            var thisWired = toClassParamWire(null, this);
            invoker(fn, thisWired);
          };
        }, tffn1: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire) {
          return function(arg0) {
            var thisWired = toClassParamWire(null, this);
            var arg0Wired = toArg0Wire(null, arg0);
            invoker(fn, thisWired, arg0Wired);
          };
        }, tffn2: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire) {
          return function(arg0, arg1) {
            var thisWired = toClassParamWire(null, this);
            var arg0Wired = toArg0Wire(null, arg0);
            var arg1Wired = toArg1Wire(null, arg1);
            invoker(fn, thisWired, arg0Wired, arg1Wired);
          };
        }, ttfn0: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire) {
          return function() {
            var thisWired = toClassParamWire(null, this);
            var rv = invoker(fn, thisWired);
            var ret = fromRetWire(rv);
            return ret;
          };
        }, ttfn1: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire) {
          return function(arg0) {
            var thisWired = toClassParamWire(null, this);
            var arg0Wired = toArg0Wire(null, arg0);
            var rv = invoker(fn, thisWired, arg0Wired);
            var ret = fromRetWire(rv);
            return ret;
          };
        }, ttfn2: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire) {
          return function(arg0, arg1) {
            var thisWired = toClassParamWire(null, this);
            var arg0Wired = toArg0Wire(null, arg0);
            var arg1Wired = toArg1Wire(null, arg1);
            var rv = invoker(fn, thisWired, arg0Wired, arg1Wired);
            var ret = fromRetWire(rv);
            return ret;
          };
        }, ttfn3: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire, toArg2Wire) {
          return function(arg0, arg1, arg2) {
            var thisWired = toClassParamWire(null, this);
            var arg0Wired = toArg0Wire(null, arg0);
            var arg1Wired = toArg1Wire(null, arg1);
            var arg2Wired = toArg2Wire(null, arg2);
            var rv = invoker(fn, thisWired, arg0Wired, arg1Wired, arg2Wired);
            var ret = fromRetWire(rv);
            return ret;
          };
        }, ttfn4: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire, toArg2Wire, toArg3Wire) {
          return function(arg0, arg1, arg2, arg3) {
            var thisWired = toClassParamWire(null, this);
            var arg0Wired = toArg0Wire(null, arg0);
            var arg1Wired = toArg1Wire(null, arg1);
            var arg2Wired = toArg2Wire(null, arg2);
            var arg3Wired = toArg3Wire(null, arg3);
            var rv = invoker(fn, thisWired, arg0Wired, arg1Wired, arg2Wired, arg3Wired);
            var ret = fromRetWire(rv);
            return ret;
          };
        }, ttfn5: function(humanName, throwBindingError2, invoker, fn, runDestructors2, fromRetWire, toClassParamWire, toArg0Wire, toArg1Wire, toArg2Wire, toArg3Wire, toArg4Wire) {
          return function(arg0, arg1, arg2, arg3, arg4) {
            var thisWired = toClassParamWire(null, this);
            var arg0Wired = toArg0Wire(null, arg0);
            var arg1Wired = toArg1Wire(null, arg1);
            var arg2Wired = toArg2Wire(null, arg2);
            var arg3Wired = toArg3Wire(null, arg3);
            var arg4Wired = toArg4Wire(null, arg4);
            var rv = invoker(fn, thisWired, arg0Wired, arg1Wired, arg2Wired, arg3Wired, arg4Wired);
            var ret = fromRetWire(rv);
            return ret;
          };
        } };
        var stackRestore = (val) => __emscripten_stack_restore(val);
        var stackSave = () => _emscripten_stack_get_current();
        function usesDestructorStack(argTypes) {
          for (var i2 = 1; i2 < argTypes.length; ++i2) if (argTypes[i2]?.usesDestructor) return true;
          return false;
        }
        function craftInvokerFunction(humanName, argTypes, classType, cppInvokerFunc, cppTargetFunc, isAsync) {
          var argCount = argTypes.length;
          if (argCount < 2) throwBindingError("argTypes array size mismatch! Must at least get return value and receiver (this) types!");
          var isClassMethodFunc = argTypes[1] !== null && classType !== null;
          var needsDestructorStack = usesDestructorStack(argTypes);
          var argsNeedStack = argsUseStackAlloc(argTypes);
          var useStackFrame = argsNeedStack && !isAsync && !needsDestructorStack;
          if (argsNeedStack && !useStackFrame) needsDestructorStack = true;
          var returns = !argTypes[0].isVoid;
          var expectedArgCount = argCount - 2;
          var retType = argTypes[0];
          var instType = argTypes[1];
          var closureArgs = [humanName, throwBindingError, cppInvokerFunc, cppTargetFunc, runDestructors, retType.fromWireType.bind(retType), instType?.toWireType.bind(instType)];
          if (useStackFrame) closureArgs.push(stackSave, stackRestore);
          for (var i2 = 2; i2 < argCount; ++i2) {
            var argType = argTypes[i2];
            closureArgs.push(argType.toWireType.bind(argType));
          }
          var cleanupMode = useStackFrame ? "s" : needsDestructorStack ? "d" : "n";
          var signature = `${isClassMethodFunc ? "t" : "f"}${returns ? "t" : "f"}${isAsync ? "t" : "f"}${cleanupMode}${expectedArgCount}`;
          var invokerFactory = invokerFunctions[signature];
          var invokerFn = invokerFactory(...closureArgs);
          return createNamedFunction(humanName, invokerFn);
        }
        var heap32VectorToArray = (count, firstElement) => {
          var array = [];
          for (var i2 = 0; i2 < count; i2++) array.push(HEAPU32[firstElement + i2 * 4 >>> 2 >>> 0]);
          return array;
        };
        var getFunctionName = (signature) => {
          signature = signature.trim();
          const argsIndex = signature.indexOf("(");
          if (argsIndex === -1) return signature;
          return signature.slice(0, argsIndex);
        };
        var emval_exception_decrefs = [];
        function __emval_decref(handle) {
          handle >>>= 0;
          if (handle > 9 && 0 === --emval_handles[handle + 1]) {
            var value = emval_handles[handle];
            emval_handles[handle] = void 0;
            var destructor = emval_exception_decrefs[handle];
            if (destructor) {
              emval_exception_decrefs[handle] = void 0;
              destructor(value);
            }
            emval_freelist.push(handle);
          }
        }
        var EmValType = { name: "emscripten::val", fromWireType: (handle) => {
          var rv = Emval.toValue(handle);
          __emval_decref(handle);
          return rv;
        }, toWireType: (destructors, value) => Emval.toHandle(value), readValueFromPointer: readPointer };
        var HEAPF32;
        var HEAPF64;
        var floatReadValueFromPointer = (name2, width) => {
          switch (width) {
            case 4:
              return function(pointer) {
                return this.fromWireType(HEAPF32[pointer >>> 2 >>> 0]);
              };
            case 8:
              return function(pointer) {
                return this.fromWireType(HEAPF64[pointer >>> 3 >>> 0]);
              };
            default:
              throw new TypeError(`invalid float width (${width}): ${name2}`);
          }
        };
        var installIndexedIterator = (proto, sizeMethodName, getMethodName) => {
          const makeIterator = (size, getValue) => {
            let index = 0;
            return { next() {
              if (index >= size) return { done: true };
              const current = index;
              index++;
              const value = getValue(current);
              return { value, done: false };
            }, [Symbol.iterator]() {
              return this;
            } };
          };
          if (!proto[Symbol.iterator]) proto[Symbol.iterator] = function() {
            const size = this[sizeMethodName]();
            return makeIterator(size, (i2) => this[getMethodName](i2));
          };
        };
        var EmValOptionalType = Object.assign({ optional: true }, EmValType);
        var stringToUTF8 = (str3, outPtr, maxBytesToWrite) => stringToUTF8Array(str3, HEAPU8, outPtr, maxBytesToWrite);
        var UTF16Decoder = globalThis.TextDecoder ? new TextDecoder("utf-16le") : void 0;
        var UTF16ToString = (ptr, maxBytesToRead, ignoreNul) => {
          var idx = ptr >>> 1;
          var endIdx = findStringEnd(HEAPU16, idx, maxBytesToRead / 2, ignoreNul);
          if (endIdx - idx > 16 && UTF16Decoder) return UTF16Decoder.decode(HEAPU16.subarray(idx >>> 0, endIdx >>> 0));
          var str3 = "";
          for (var i2 = idx; i2 < endIdx; ++i2) {
            var codeUnit = HEAPU16[i2 >>> 0];
            str3 += String.fromCharCode(codeUnit);
          }
          return str3;
        };
        var UTF32ToString = (ptr, maxBytesToRead, ignoreNul) => {
          var str3 = "";
          var startIdx = ptr >>> 2;
          for (var i2 = 0; !(i2 >= maxBytesToRead / 4); i2++) {
            var utf32 = HEAPU32[startIdx + i2 >>> 0];
            if (!utf32 && !ignoreNul) break;
            str3 += String.fromCodePoint(utf32);
          }
          return str3;
        };
        var lengthBytesUTF16 = (str3) => str3.length * 2;
        var lengthBytesUTF32 = (str3) => {
          var len = 0;
          for (var i2 = 0; i2 < str3.length; ++i2) {
            var codePoint = str3.codePointAt(i2);
            if (codePoint > 65535) i2++;
            len += 4;
          }
          return len;
        };
        var stringToUTF16 = (str3, outPtr, maxBytesToWrite = 2147483647) => {
          if (maxBytesToWrite < 2) return 0;
          maxBytesToWrite -= 2;
          var startPtr = outPtr;
          var numCharsToWrite = maxBytesToWrite < str3.length * 2 ? maxBytesToWrite / 2 : str3.length;
          for (var i2 = 0; i2 < numCharsToWrite; ++i2) {
            var codeUnit = str3.charCodeAt(i2);
            HEAP16[outPtr >>> 1 >>> 0] = codeUnit;
            outPtr += 2;
          }
          HEAP16[outPtr >>> 1 >>> 0] = 0;
          return outPtr - startPtr;
        };
        var stringToUTF32 = (str3, outPtr, maxBytesToWrite = 2147483647) => {
          outPtr >>>= 0;
          if (maxBytesToWrite < 4) return 0;
          var startPtr = outPtr;
          var endPtr = startPtr + maxBytesToWrite - 4;
          for (var i2 = 0; i2 < str3.length; ++i2) {
            var codePoint = str3.codePointAt(i2);
            if (codePoint > 65535) i2++;
            HEAP32[outPtr >>> 2 >>> 0] = codePoint;
            outPtr += 4;
            if (outPtr + 4 > endPtr) break;
          }
          HEAP32[outPtr >>> 2 >>> 0] = 0;
          return outPtr - startPtr;
        };
        var emval_methodCallers = [];
        var emval_addMethodCaller = (caller) => {
          var id3 = emval_methodCallers.length;
          emval_methodCallers.push(caller);
          return id3;
        };
        var emval_returnValue = (toReturnWire, destructorsRef, handle) => {
          var destructors = [];
          var result = toReturnWire(destructors, handle);
          if (destructors.length) HEAPU32[destructorsRef >>> 2 >>> 0] = Emval.toHandle(destructors);
          return result;
        };
        var emval_symbols = {};
        var getStringOrSymbol = (address) => {
          var symbol = emval_symbols[address];
          if (symbol === void 0) return AsciiToString(address);
          return symbol;
        };
        var emval_invokerFunctions = { "1f0": () => (handle, methodName) => {
          Emval.toValue(handle)[getStringOrSymbol(methodName)]();
        }, "1f1": (argFromPtr0) => (handle, methodName, destructorsRef, args) => {
          Emval.toValue(handle)[getStringOrSymbol(methodName)](argFromPtr0(args));
        }, "1f2": (argFromPtr0, argFromPtr1) => (handle, methodName, destructorsRef, args) => {
          Emval.toValue(handle)[getStringOrSymbol(methodName)](argFromPtr0(args), argFromPtr1(args + 8));
        }, "1f3": (argFromPtr0, argFromPtr1, argFromPtr2) => (handle, methodName, destructorsRef, args) => {
          Emval.toValue(handle)[getStringOrSymbol(methodName)](argFromPtr0(args), argFromPtr1(args + 8), argFromPtr2(args + 16));
        }, "1f4": (argFromPtr0, argFromPtr1, argFromPtr2, argFromPtr3) => (handle, methodName, destructorsRef, args) => {
          Emval.toValue(handle)[getStringOrSymbol(methodName)](argFromPtr0(args), argFromPtr1(args + 8), argFromPtr2(args + 16), argFromPtr3(args + 24));
        }, "1f6": (argFromPtr0, argFromPtr1, argFromPtr2, argFromPtr3, argFromPtr4, argFromPtr5) => (handle, methodName, destructorsRef, args) => {
          Emval.toValue(handle)[getStringOrSymbol(methodName)](argFromPtr0(args), argFromPtr1(args + 8), argFromPtr2(args + 16), argFromPtr3(args + 24), argFromPtr4(args + 32), argFromPtr5(args + 40));
        }, "1f7": (argFromPtr0, argFromPtr1, argFromPtr2, argFromPtr3, argFromPtr4, argFromPtr5, argFromPtr6) => (handle, methodName, destructorsRef, args) => {
          Emval.toValue(handle)[getStringOrSymbol(methodName)](argFromPtr0(args), argFromPtr1(args + 8), argFromPtr2(args + 16), argFromPtr3(args + 24), argFromPtr4(args + 32), argFromPtr5(args + 40), argFromPtr6(args + 48));
        }, "1t1": (toReturnWire, argFromPtr0) => (handle, methodName, destructorsRef, args) => emval_returnValue(toReturnWire, destructorsRef, Emval.toValue(handle)[getStringOrSymbol(methodName)](argFromPtr0(args))), "2t1": (toReturnWire, argFromPtr0) => (handle, methodName, destructorsRef, args) => emval_returnValue(toReturnWire, destructorsRef, new (Emval.toValue(handle))(argFromPtr0(args))), "3t1": (toReturnWire, argFromPtr0) => (handle, methodName, destructorsRef, args) => emval_returnValue(toReturnWire, destructorsRef, argFromPtr0(args)) };
        var requireRegisteredType = (typeID, humanName) => {
          var impl = registeredTypes[typeID];
          if (void 0 === impl) throwBindingError(`${humanName} has unknown type ${getTypeName(typeID)}`);
          return impl;
        };
        var emval_lookupTypes = (argCount, argTypes) => {
          var a = new Array(argCount);
          for (var i2 = 0; i2 < argCount; ++i2) a[i2] = requireRegisteredType(HEAPU32[argTypes + i2 * 4 >>> 2 >>> 0], `parameter ${i2}`);
          return a;
        };
        var bigintToI53Checked = (num3) => num3 < -9007199254740992 || num3 > 9007199254740992 ? NaN : Number(num3);
        var MONTH_DAYS_LEAP_CUMULATIVE = [0, 31, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335];
        var MONTH_DAYS_REGULAR_CUMULATIVE = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
        var isLeapYear = (year) => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
        var ydayFromDate = (date2) => {
          var leap = isLeapYear(date2.getFullYear());
          var monthDaysCumulative = leap ? MONTH_DAYS_LEAP_CUMULATIVE : MONTH_DAYS_REGULAR_CUMULATIVE;
          var yday = monthDaysCumulative[date2.getMonth()] + date2.getDate() - 1;
          return yday;
        };
        var checkWasiClock = (clock_id) => clock_id >= 0 && clock_id <= 3;
        var _emscripten_date_now = () => Date.now();
        var _emscripten_get_now = () => performance.now();
        var getHeapMax = () => 4294901760;
        var growMemory = (size) => {
          var oldHeapSize = wasmMemory.buffer.byteLength;
          var pages = (size - oldHeapSize + 65535) / 65536 | 0;
          try {
            wasmMemory.grow(pages);
            updateMemoryViews();
            return 1;
          } catch (e) {
          }
        };
        var ENV = {};
        var getExecutableName = () => thisProgram;
        var getEnvStrings = () => {
          if (!getEnvStrings.strings) {
            var lang = (globalThis.navigator?.language ?? "C").replace("-", "_") + ".UTF-8";
            var env = { USER: "web_user", LOGNAME: "web_user", PATH: "/", PWD: "/", HOME: "/home/web_user", LANG: lang, _: getExecutableName() };
            for (var x2 in ENV) if (ENV[x2] === void 0) delete env[x2];
            else env[x2] = ENV[x2];
            var strings = [];
            for (var x2 in env) strings.push(`${x2}=${env[x2]}`);
            getEnvStrings.strings = strings;
          }
          return getEnvStrings.strings;
        };
        var doReadv = (stream, iov, iovcnt, offset) => {
          var ret = 0;
          for (var i2 = 0; i2 < iovcnt; i2++) {
            var ptr = HEAPU32[iov >>> 2 >>> 0];
            var len = HEAPU32[iov + 4 >>> 2 >>> 0];
            iov += 8;
            try {
              var curr = FS.read(stream, HEAP8, ptr, len, offset);
            } catch (e) {
              if (ret > 0 && e instanceof FS.ErrnoError && (e.errno == 6 || e.errno == 6)) break;
              throw e;
            }
            if (curr < 0) return -1;
            ret += curr;
            if (curr < len) break;
            if (typeof offset !== "undefined") offset += curr;
          }
          return ret;
        };
        var doWritev = (stream, iov, iovcnt, offset) => {
          if (iovcnt == 1) return FS.write(stream, HEAP8, HEAPU32[iov >>> 2 >>> 0], HEAPU32[iov + 4 >>> 2 >>> 0], offset);
          var total = 0;
          for (var i2 = 0, p = iov; i2 < iovcnt; i2++, p += 8) total += HEAPU32[p + 4 >>> 2 >>> 0];
          var view = new Uint8Array(total);
          var voff = 0;
          for (i2 = 0; i2 < iovcnt; i2++, iov += 8) {
            var ptr = HEAPU32[iov >>> 2 >>> 0];
            var len = HEAPU32[iov + 4 >>> 2 >>> 0];
            view.set(HEAPU8.subarray(ptr >>> 0, ptr + len >>> 0), voff);
            voff += len;
          }
          return FS.write(stream, view, 0, total, offset);
        };
        var syscallGetVarargP = syscallGetVarargI;
        FS.createPreloadedFile = (parent, name2, url, canRead, canWrite, onload, onerror, dontCreateFile, canOwn, preFinish) => {
          FS_preloadFile(parent, name2, url, canRead, canWrite, dontCreateFile, canOwn, preFinish).then(onload).catch(onerror);
        };
        FS.preloadFile = FS_preloadFile;
        FS.staticInit();
        (() => {
          let proto = ClassHandle.prototype;
          Object.assign(proto, { isAliasOf(other) {
            if (!(this instanceof ClassHandle)) return false;
            if (!(other instanceof ClassHandle)) return false;
            var leftClass = this.$$.ptrType.registeredClass;
            var left = this.$$.ptr;
            other.$$ = other.$$;
            var rightClass = other.$$.ptrType.registeredClass;
            var right = other.$$.ptr;
            while (leftClass.baseClass) {
              left = leftClass.upcast(left);
              leftClass = leftClass.baseClass;
            }
            while (rightClass.baseClass) {
              right = rightClass.upcast(right);
              rightClass = rightClass.baseClass;
            }
            return leftClass === rightClass && left === right;
          }, clone() {
            if (!this.$$.ptr) throwInstanceAlreadyDeleted(this);
            if (this.$$.preservePointerOnDelete) {
              this.$$.count.value += 1;
              return this;
            } else {
              var clone = attachFinalizer(Object.create(Object.getPrototypeOf(this), { $$: { value: shallowCopyInternalPointer(this.$$) } }));
              clone.$$.count.value += 1;
              clone.$$.deleteScheduled = false;
              return clone;
            }
          }, delete() {
            if (!this.$$.ptr) throwInstanceAlreadyDeleted(this);
            if (this.$$.deleteScheduled && !this.$$.preservePointerOnDelete) throwBindingError("Object already scheduled for deletion");
            detachFinalizer(this);
            releaseClassHandle(this.$$);
            if (!this.$$.preservePointerOnDelete) {
              this.$$.smartPtr = void 0;
              this.$$.ptr = void 0;
            }
          }, isDeleted() {
            return !this.$$.ptr;
          }, deleteLater() {
            if (!this.$$.ptr) throwInstanceAlreadyDeleted(this);
            if (this.$$.deleteScheduled && !this.$$.preservePointerOnDelete) throwBindingError("Object already scheduled for deletion");
            deletionQueue.push(this);
            if (deletionQueue.length === 1 && void 0) (void 0)(flushPendingDeletes);
            this.$$.deleteScheduled = true;
            return this;
          } });
          const symbolDispose = Symbol.dispose;
          if (symbolDispose) proto[symbolDispose] = proto["delete"];
        })();
        (() => {
          Object.assign(RegisteredPointer.prototype, { getPointee(ptr) {
            if (this.rawGetPointee) ptr = this.rawGetPointee(ptr);
            return ptr;
          }, destructor(ptr) {
            this.rawDestructor?.(ptr);
          }, readValueFromPointer: readPointer, fromWireType: RegisteredPointer_fromWireType });
        })();
        if (Module["noExitRuntime"]) Module["noExitRuntime"];
        if (Module["print"]) out = Module["print"];
        if (Module["printErr"]) err2 = Module["printErr"];
        if (Module["arguments"]) Module["arguments"];
        if (Module["thisProgram"]) thisProgram = Module["thisProgram"];
        var preInit = Module["preInit"];
        if (preInit) {
          if (typeof preInit === "function") Module["preInit"] = preInit = [preInit];
          while (preInit.length > 0) preInit.shift()();
        }
        var ___getTypeName, _malloc, _free, _emscripten_builtin_memalign, _emscripten_stack_get_end, ___trap, _emscripten_stack_init, __emscripten_stack_restore, _emscripten_stack_get_current, wasmMemory, wasmTable;
        function assignWasmExports(wasmExports2) {
          ___getTypeName = wasmExports2["Z"];
          _malloc = wasmExports2["$"];
          _free = wasmExports2["aa"];
          _emscripten_builtin_memalign = wasmExports2["ba"];
          _emscripten_stack_get_end = wasmExports2["ca"];
          ___trap = wasmExports2["da"];
          _emscripten_stack_init = wasmExports2["ea"];
          __emscripten_stack_restore = wasmExports2["fa"];
          _emscripten_stack_get_current = wasmExports2["ga"];
          wasmMemory = wasmExports2["X"];
          wasmTable = wasmExports2["_"];
        }
        var wasmImports = { q: function(fd2, cmd, varargs) {
          varargs >>>= 0;
          SYSCALLS.varargs = varargs;
          try {
            var stream = SYSCALLS.getStreamFromFD(fd2);
            switch (cmd) {
              case 0:
                var arg = syscallGetVarargI();
                if (arg < 0) return -28;
                while (FS.streams[arg]) arg++;
                var newStream;
                newStream = FS.dupStream(stream, arg);
                return newStream.fd;
              case 1:
              case 2:
                return 0;
              case 3:
                return stream.flags;
              case 4:
                arg = syscallGetVarargI();
                stream.flags = stream.flags & -289793 | arg & 289792;
                return 0;
              case 12:
                arg = syscallGetVarargP();
                HEAP16[arg + 0 >>> 1 >>> 0] = 2;
                return 0;
              case 13:
              case 14:
                return 0;
            }
            return -28;
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return -e.errno;
          }
        }, Q: function(fd2, buf) {
          buf >>>= 0;
          try {
            return SYSCALLS.writeStat(buf, FS.fstat(fd2));
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return -e.errno;
          }
        }, R: function(fd2, op, varargs) {
          varargs >>>= 0;
          SYSCALLS.varargs = varargs;
          try {
            var stream = SYSCALLS.getStreamFromFD(fd2);
            switch (op) {
              case 21509:
                if (!stream.tty) return -59;
                return 0;
              case 21505:
                if (!stream.tty) return -59;
                if (stream.tty.ops.ioctl_tcgets) {
                  var termios = stream.tty.ops.ioctl_tcgets(stream);
                  var argp = syscallGetVarargP();
                  HEAP32[argp >>> 2 >>> 0] = termios.c_iflag || 0;
                  HEAP32[argp + 4 >>> 2 >>> 0] = termios.c_oflag || 0;
                  HEAP32[argp + 8 >>> 2 >>> 0] = termios.c_cflag || 0;
                  HEAP32[argp + 12 >>> 2 >>> 0] = termios.c_lflag || 0;
                  for (var i2 = 0; i2 < 32; i2++) HEAP8[argp + i2 + 17 >>> 0] = termios.c_cc[i2] || 0;
                  return 0;
                }
                return 0;
              case 21510:
              case 21511:
              case 21512:
                if (!stream.tty) return -59;
                return 0;
              case 21506:
              case 21507:
              case 21508:
                if (!stream.tty) return -59;
                if (stream.tty.ops.ioctl_tcsets) {
                  argp = syscallGetVarargP();
                  var c_iflag = HEAP32[argp >>> 2 >>> 0];
                  var c_oflag = HEAP32[argp + 4 >>> 2 >>> 0];
                  var c_cflag = HEAP32[argp + 8 >>> 2 >>> 0];
                  var c_lflag = HEAP32[argp + 12 >>> 2 >>> 0];
                  var c_cc = [];
                  for (i2 = 0; i2 < 32; i2++) c_cc.push(HEAP8[argp + i2 + 17 >>> 0]);
                  return stream.tty.ops.ioctl_tcsets(stream.tty, op, { c_iflag, c_oflag, c_cflag, c_lflag, c_cc });
                }
                return 0;
              case 21519:
                if (!stream.tty) return -59;
                argp = syscallGetVarargP();
                HEAP32[argp >>> 2 >>> 0] = 0;
                return 0;
              case 21520:
                if (!stream.tty) return -59;
                return -28;
              case 21537:
              case 21531:
                argp = syscallGetVarargP();
                return FS.ioctl(stream, op, argp);
              case 21523:
                if (!stream.tty) return -59;
                if (stream.tty.ops.ioctl_tiocgwinsz) {
                  var winsize = stream.tty.ops.ioctl_tiocgwinsz(stream.tty);
                  argp = syscallGetVarargP();
                  HEAP16[argp >>> 1 >>> 0] = winsize[0];
                  HEAP16[argp + 2 >>> 1 >>> 0] = winsize[1];
                }
                return 0;
              case 21524:
                if (!stream.tty) return -59;
                return 0;
              case 21515:
                if (!stream.tty) return -59;
                return 0;
              default:
                return -28;
            }
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return -e.errno;
          }
        }, P: function(dirfd, path, buf, flags) {
          path >>>= 0;
          buf >>>= 0;
          try {
            path = SYSCALLS.getStr(path);
            var nofollow = flags & 256;
            var allowEmpty = flags & 4096;
            flags &= -6401;
            path = SYSCALLS.calculateAt(dirfd, path, allowEmpty);
            return SYSCALLS.writeStat(buf, nofollow ? FS.lstat(path) : FS.stat(path));
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return -e.errno;
          }
        }, B: function(dirfd, path, flags, varargs) {
          path >>>= 0;
          varargs >>>= 0;
          SYSCALLS.varargs = varargs;
          try {
            path = SYSCALLS.getStr(path);
            path = SYSCALLS.calculateAt(dirfd, path);
            var mode = varargs ? syscallGetVarargI() : 0;
            if (flags & 64) mode &= ~SYSCALLS.currentUmask;
            return FS.open(path, flags, mode).fd;
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return -e.errno;
          }
        }, H: () => abort(""), E: function(typeID, name2, size, minRange, maxRange) {
          typeID >>>= 0;
          name2 >>>= 0;
          size >>>= 0;
          name2 = AsciiToString(name2);
          const isUnsignedType = minRange === 0n;
          let fromWireType = (value) => value;
          if (isUnsignedType) {
            const bitSize = size * 8;
            fromWireType = (value) => BigInt.asUintN(bitSize, value);
            maxRange = fromWireType(maxRange);
          }
          registerType(typeID, { name: name2, fromWireType, toWireType: (destructors, value) => {
            if (typeof value === "number") value = BigInt(value);
            return value;
          }, readValueFromPointer: integerReadValueFromPointer(name2, size, !isUnsignedType) });
        }, V: function(typeID, name2, trueValue, falseValue) {
          typeID >>>= 0;
          name2 >>>= 0;
          name2 = AsciiToString(name2);
          registerType(typeID, { name: name2, fromWireType: function(wt) {
            return !!wt;
          }, toWireType: function(destructors, o) {
            return o ? trueValue : falseValue;
          }, readValueFromPointer: function(pointer) {
            return this.fromWireType(HEAPU8[pointer >>> 0]);
          } });
        }, l: function(typeID, pointerTypeID, constPointerTypeID, baseClassTypeID, getActualTypeSignature, getActualType, upcastSignature, upcast, downcastSignature, downcast, name2, destructorSignature, rawDestructor) {
          typeID >>>= 0;
          pointerTypeID >>>= 0;
          constPointerTypeID >>>= 0;
          baseClassTypeID >>>= 0;
          getActualTypeSignature >>>= 0;
          getActualType >>>= 0;
          upcastSignature >>>= 0;
          upcast >>>= 0;
          downcastSignature >>>= 0;
          downcast >>>= 0;
          name2 >>>= 0;
          destructorSignature >>>= 0;
          rawDestructor >>>= 0;
          name2 = AsciiToString(name2);
          getActualType = embind__requireFunction(getActualTypeSignature, getActualType);
          upcast &&= embind__requireFunction(upcastSignature, upcast);
          downcast &&= embind__requireFunction(downcastSignature, downcast);
          rawDestructor = embind__requireFunction(destructorSignature, rawDestructor);
          var legalFunctionName = makeLegalFunctionName(name2);
          exposePublicSymbol(legalFunctionName, function() {
            throwUnboundTypeError(`Cannot construct ${name2} due to unbound types`, [baseClassTypeID]);
          });
          whenDependentTypesAreResolved([typeID, pointerTypeID, constPointerTypeID], baseClassTypeID ? [baseClassTypeID] : [], (base) => {
            base = base[0];
            var baseClass;
            var basePrototype;
            if (baseClassTypeID) {
              baseClass = base.registeredClass;
              basePrototype = baseClass.instancePrototype;
            } else basePrototype = ClassHandle.prototype;
            var constructor = createNamedFunction(name2, function(...args) {
              if (Object.getPrototypeOf(this) !== instancePrototype) throw new BindingError(`Use 'new' to construct ${name2}`);
              if (void 0 === registeredClass.constructor_body) throw new BindingError(`${name2} has no accessible constructor`);
              var body = registeredClass.constructor_body[args.length];
              if (void 0 === body) throw new BindingError(`Tried to invoke ctor of ${name2} with invalid number of parameters (${args.length}) - expected (${Object.keys(registeredClass.constructor_body).toString()}) parameters instead!`);
              return body.apply(this, args);
            });
            var instancePrototype = Object.create(basePrototype, { constructor: { value: constructor } });
            constructor.prototype = instancePrototype;
            var registeredClass = new RegisteredClass(name2, constructor, instancePrototype, rawDestructor, baseClass, getActualType, upcast, downcast);
            if (registeredClass.baseClass) {
              registeredClass.baseClass.__derivedClasses ??= [];
              registeredClass.baseClass.__derivedClasses.push(registeredClass);
            }
            var referenceConverter = new RegisteredPointer(name2, registeredClass, true, false, false);
            var pointerConverter = new RegisteredPointer(name2 + "*", registeredClass, false, false, false);
            var constPointerConverter = new RegisteredPointer(name2 + " const*", registeredClass, false, true, false);
            registeredPointers[typeID] = { pointerType: pointerConverter, constPointerType: constPointerConverter };
            replacePublicSymbol(legalFunctionName, constructor);
            return [referenceConverter, pointerConverter, constPointerConverter];
          });
        }, o: function(classTypeID, argCount, rawArgTypesAddr, invokerSignature, invoker, rawConstructor) {
          classTypeID >>>= 0;
          rawArgTypesAddr >>>= 0;
          invokerSignature >>>= 0;
          invoker >>>= 0;
          rawConstructor >>>= 0;
          var argTypeIDs = heap32VectorToArray(argCount, rawArgTypesAddr);
          invoker = embind__requireFunction(invokerSignature, invoker);
          whenDependentTypesAreResolved([], [classTypeID], (classType) => {
            classType = classType[0];
            var humanName = `constructor ${classType.name}`;
            if (void 0 === classType.registeredClass.constructor_body) classType.registeredClass.constructor_body = [];
            if (void 0 !== classType.registeredClass.constructor_body[argCount - 1]) throw new BindingError(`Cannot register multiple constructors with identical number of parameters (${argCount - 1}) for class '${classType.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);
            classType.registeredClass.constructor_body[argCount - 1] = () => {
              throwUnboundTypeError(`Cannot construct ${classType.name} due to unbound types`, argTypeIDs);
            };
            whenDependentTypesAreResolved([], argTypeIDs, (argTypes) => {
              argTypes.splice(1, 0, null);
              classType.registeredClass.constructor_body[argCount - 1] = craftInvokerFunction(humanName, argTypes, null, invoker, rawConstructor);
              return [];
            });
            return [];
          });
        }, a: function(classTypeID, methodName, argCount, rawArgTypesAddr, invokerSignature, rawInvoker, context, isPureVirtual, isAsync) {
          classTypeID >>>= 0;
          methodName >>>= 0;
          rawArgTypesAddr >>>= 0;
          invokerSignature >>>= 0;
          rawInvoker >>>= 0;
          context >>>= 0;
          var argTypeIDs = heap32VectorToArray(argCount, rawArgTypesAddr);
          methodName = AsciiToString(methodName);
          methodName = getFunctionName(methodName);
          rawInvoker = embind__requireFunction(invokerSignature, rawInvoker);
          whenDependentTypesAreResolved([], [classTypeID], (classType) => {
            classType = classType[0];
            var humanName = `${classType.name}.${methodName}`;
            if (methodName.startsWith("@@")) methodName = Symbol[methodName.substring(2)];
            if (isPureVirtual) classType.registeredClass.pureVirtualFunctions.push(methodName);
            function unboundTypesHandler() {
              throwUnboundTypeError(`Cannot call ${humanName} due to unbound types`, argTypeIDs);
            }
            var proto = classType.registeredClass.instancePrototype;
            var method = proto[methodName];
            if (void 0 === method || void 0 === method.overloadTable && method.className !== classType.name && method.argCount === argCount - 2) {
              unboundTypesHandler.argCount = argCount - 2;
              unboundTypesHandler.className = classType.name;
              proto[methodName] = unboundTypesHandler;
            } else {
              ensureOverloadTable(proto, methodName, humanName);
              proto[methodName].overloadTable[argCount - 2] = unboundTypesHandler;
            }
            whenDependentTypesAreResolved([], argTypeIDs, (argTypes) => {
              var memberFunction = craftInvokerFunction(humanName, argTypes, classType, rawInvoker, context, isAsync);
              if (void 0 === proto[methodName].overloadTable) {
                memberFunction.argCount = argCount - 2;
                proto[methodName] = memberFunction;
              } else proto[methodName].overloadTable[argCount - 2] = memberFunction;
              return [];
            });
            return [];
          });
        }, T: function(typeID) {
          typeID >>>= 0;
          return registerType(typeID, EmValType);
        }, D: function(typeID, name2, size) {
          typeID >>>= 0;
          name2 >>>= 0;
          size >>>= 0;
          name2 = AsciiToString(name2);
          registerType(typeID, { name: name2, fromWireType: (value) => value, toWireType: (destructors, value) => value, readValueFromPointer: floatReadValueFromPointer(name2, size) });
        }, f: function(name2, argCount, rawArgTypesAddr, signature, rawInvoker, fn, isAsync) {
          name2 >>>= 0;
          rawArgTypesAddr >>>= 0;
          signature >>>= 0;
          rawInvoker >>>= 0;
          fn >>>= 0;
          var argTypeIDs = heap32VectorToArray(argCount, rawArgTypesAddr);
          name2 = AsciiToString(name2);
          name2 = getFunctionName(name2);
          rawInvoker = embind__requireFunction(signature, rawInvoker);
          exposePublicSymbol(name2, function() {
            throwUnboundTypeError(`Cannot call ${name2} due to unbound types`, argTypeIDs);
          }, argCount - 1);
          whenDependentTypesAreResolved([], argTypeIDs, (argTypes) => {
            var invokerArgsArray = [argTypes[0], null].concat(argTypes.slice(1));
            replacePublicSymbol(name2, craftInvokerFunction(name2, invokerArgsArray, null, rawInvoker, fn, isAsync), argCount - 1);
            return [];
          });
        }, k: function(typeID, name2, size, minRange, maxRange) {
          typeID >>>= 0;
          name2 >>>= 0;
          size >>>= 0;
          name2 = AsciiToString(name2);
          const isUnsignedType = minRange === 0;
          let fromWireType = (value) => value;
          if (isUnsignedType) {
            var bitshift = 32 - 8 * size;
            fromWireType = (value) => value << bitshift >>> bitshift;
            maxRange = fromWireType(maxRange);
          }
          registerType(typeID, { name: name2, fromWireType, toWireType: (destructors, value) => value, readValueFromPointer: integerReadValueFromPointer(name2, size, minRange !== 0) });
        }, x: function(classTypeID, elementTypeID, sizeMethodName, getMethodName) {
          classTypeID >>>= 0;
          elementTypeID >>>= 0;
          sizeMethodName >>>= 0;
          getMethodName >>>= 0;
          sizeMethodName = AsciiToString(sizeMethodName);
          getMethodName = AsciiToString(getMethodName);
          whenDependentTypesAreResolved([], [classTypeID, elementTypeID], (types) => {
            const classType = types[0];
            installIndexedIterator(classType.registeredClass.instancePrototype, sizeMethodName, getMethodName);
            return [];
          });
        }, g: function(typeID, dataTypeIndex, name2) {
          typeID >>>= 0;
          name2 >>>= 0;
          var typeMapping = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array, Float64Array, Uint8ClampedArray, BigInt64Array, BigUint64Array];
          var TA = typeMapping[dataTypeIndex];
          function decodeMemoryView(handle) {
            var size = HEAPU32[handle >>> 2 >>> 0];
            var data = HEAPU32[handle + 4 >>> 2 >>> 0];
            return new TA(HEAP8.buffer, data, size);
          }
          name2 = AsciiToString(name2);
          registerType(typeID, { name: name2, fromWireType: decodeMemoryView, readValueFromPointer: decodeMemoryView }, { ignoreDuplicateRegistrations: true });
        }, y: function(optionalTypeID, typeID) {
          optionalTypeID >>>= 0;
          typeID >>>= 0;
          registerType(optionalTypeID, EmValOptionalType);
        }, U: function(typeID, name2) {
          typeID >>>= 0;
          name2 >>>= 0;
          name2 = AsciiToString(name2);
          registerType(typeID, { name: name2, fromWireType(value) {
            var length = HEAPU32[value >>> 2 >>> 0];
            var payload = value + 4;
            var str3;
            if (true) str3 = UTF8ToString(payload, length, true);
            else {
              str3 = "";
              for (var i2 = 0; i2 < length; ++i2) str3 += String.fromCharCode(HEAPU8[payload + i2 >>> 0]);
            }
            _free(value);
            return str3;
          }, toWireType(destructors, value) {
            if (value instanceof ArrayBuffer) value = new Uint8Array(value);
            var length;
            var valueIsOfTypeString = typeof value === "string";
            if (!(valueIsOfTypeString || ArrayBuffer.isView(value) && value.BYTES_PER_ELEMENT == 1)) throwBindingError("Cannot pass non-string to std::string");
            if (true, valueIsOfTypeString) length = lengthBytesUTF8(value);
            else length = value.length;
            var base = _malloc(4 + length + 1);
            var ptr = base + 4;
            HEAPU32[base >>> 2 >>> 0] = length;
            if (valueIsOfTypeString) if (true) stringToUTF8(value, ptr, length + 1);
            else for (var i2 = 0; i2 < length; ++i2) {
              var charCode = value.charCodeAt(i2);
              if (charCode > 255) {
                _free(base);
                throwBindingError("String has UTF-16 code units that do not fit in 8 bits");
              }
              HEAPU8[ptr + i2 >>> 0] = charCode;
            }
            else HEAPU8.set(value, ptr >>> 0);
            return base;
          }, readValueFromPointer: readPointer });
        }, s: function(typeID, charSize, name2) {
          typeID >>>= 0;
          charSize >>>= 0;
          name2 >>>= 0;
          name2 = AsciiToString(name2);
          var decodeString, encodeString, lengthBytesUTF;
          if (charSize === 2) {
            decodeString = UTF16ToString;
            encodeString = stringToUTF16;
            lengthBytesUTF = lengthBytesUTF16;
          } else {
            decodeString = UTF32ToString;
            encodeString = stringToUTF32;
            lengthBytesUTF = lengthBytesUTF32;
          }
          registerType(typeID, { name: name2, fromWireType: (value) => {
            var length = HEAPU32[value >>> 2 >>> 0];
            var str3 = decodeString(value + 4, length * charSize, true);
            _free(value);
            return str3;
          }, toWireType: (destructors, value) => {
            if (!(typeof value === "string")) throwBindingError(`Cannot pass non-string to C++ string type ${name2}`);
            var length = lengthBytesUTF(value);
            var ptr = _malloc(4 + length + charSize);
            HEAPU32[ptr >>> 2 >>> 0] = length / charSize;
            encodeString(value, ptr + 4, length + charSize);
            return ptr;
          }, readValueFromPointer: readPointer });
        }, W: function(typeID, name2) {
          typeID >>>= 0;
          name2 >>>= 0;
          name2 = AsciiToString(name2);
          registerType(typeID, { isVoid: true, name: name2, fromWireType: () => {
          }, toWireType: () => {
          } });
        }, e: function(argCount, argTypesPtr, kind2) {
          argTypesPtr >>>= 0;
          var [retType, ...argTypes] = emval_lookupTypes(argCount, argTypesPtr);
          var argFromPtr = argTypes.map((type) => type.readValueFromPointer.bind(type));
          argCount--;
          var signature = `${kind2}${retType.isVoid ? "f" : "t"}${argCount}`;
          var invokerFactory = emval_invokerFunctions[signature];
          var closureArgs = retType.isVoid ? argFromPtr : [retType.toWireType.bind(retType), ...argFromPtr];
          var invokerFunction = invokerFactory(...closureArgs);
          var functionName = `methodCaller<(${argTypes.map((t) => t.name)}) => ${retType.name}>`;
          return emval_addMethodCaller(createNamedFunction(functionName, invokerFunction));
        }, b: __emval_decref, u: function(name2) {
          name2 >>>= 0;
          if (!name2) return Emval.toHandle(globalThis);
          name2 = getStringOrSymbol(name2);
          return Emval.toHandle(globalThis[name2]);
        }, t: function(name2) {
          name2 >>>= 0;
          name2 = getStringOrSymbol(name2);
          return Emval.toHandle(Module[name2]);
        }, j: function(handle, key2) {
          handle >>>= 0;
          key2 >>>= 0;
          handle = Emval.toValue(handle);
          key2 = Emval.toValue(key2);
          return Emval.toHandle(handle[key2]);
        }, i: function(handle) {
          handle >>>= 0;
          if (handle > 9) emval_handles[handle + 1] += 1;
        }, n: function(object, constructor) {
          object >>>= 0;
          constructor >>>= 0;
          object = Emval.toValue(object);
          constructor = Emval.toValue(constructor);
          return object instanceof constructor;
        }, d: function(caller, handle, methodName, destructorsRef, args) {
          caller >>>= 0;
          handle >>>= 0;
          methodName >>>= 0;
          destructorsRef >>>= 0;
          args >>>= 0;
          return emval_methodCallers[caller](handle, methodName, destructorsRef, args);
        }, v: function() {
          return Emval.toHandle([]);
        }, h: function(v) {
          v >>>= 0;
          return Emval.toHandle(getStringOrSymbol(v));
        }, p: function() {
          return Emval.toHandle({});
        }, c: function(handle) {
          handle >>>= 0;
          var destructors = Emval.toValue(handle);
          runDestructors(destructors);
          __emval_decref(handle);
        }, m: function(handle, key2, value) {
          handle >>>= 0;
          key2 >>>= 0;
          value >>>= 0;
          handle = Emval.toValue(handle);
          key2 = Emval.toValue(key2);
          value = Emval.toValue(value);
          handle[key2] = value;
        }, w: function(handle) {
          handle >>>= 0;
          handle = Emval.toValue(handle);
          return Emval.toHandle(typeof handle);
        }, K: function(time, tmPtr) {
          time = bigintToI53Checked(time);
          tmPtr >>>= 0;
          var date2 = new Date(time * 1e3);
          if (isNaN(date2.getTime())) return 1;
          HEAP32[tmPtr >>> 2 >>> 0] = date2.getSeconds();
          HEAP32[tmPtr + 4 >>> 2 >>> 0] = date2.getMinutes();
          HEAP32[tmPtr + 8 >>> 2 >>> 0] = date2.getHours();
          HEAP32[tmPtr + 12 >>> 2 >>> 0] = date2.getDate();
          HEAP32[tmPtr + 16 >>> 2 >>> 0] = date2.getMonth();
          HEAP32[tmPtr + 20 >>> 2 >>> 0] = date2.getFullYear() - 1900;
          HEAP32[tmPtr + 24 >>> 2 >>> 0] = date2.getDay();
          var yday = ydayFromDate(date2) | 0;
          HEAP32[tmPtr + 28 >>> 2 >>> 0] = yday;
          HEAP32[tmPtr + 36 >>> 2 >>> 0] = -date2.getTimezoneOffset() * 60;
          var start = new Date(date2.getFullYear(), 0, 1);
          var summerOffset = new Date(date2.getFullYear(), 6, 1).getTimezoneOffset();
          var winterOffset = start.getTimezoneOffset();
          var dst = (summerOffset != winterOffset && date2.getTimezoneOffset() == Math.min(winterOffset, summerOffset)) | 0;
          HEAP32[tmPtr + 32 >>> 2 >>> 0] = dst;
          return 0;
        }, I: function(len, prot, flags, fd2, offset, allocated, addr) {
          len >>>= 0;
          offset = bigintToI53Checked(offset);
          allocated >>>= 0;
          addr >>>= 0;
          try {
            var stream = SYSCALLS.getStreamFromFD(fd2);
            var res = FS.mmap(stream, len, offset, prot, flags);
            var ptr = res.ptr;
            HEAP32[allocated >>> 2 >>> 0] = res.allocated;
            HEAPU32[addr >>> 2 >>> 0] = ptr;
            return 0;
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return -e.errno;
          }
        }, J: function(addr, len, prot, flags, fd2, offset) {
          addr >>>= 0;
          len >>>= 0;
          offset = bigintToI53Checked(offset);
          try {
            var stream = SYSCALLS.getStreamFromFD(fd2);
            if (prot & 2) SYSCALLS.doMsync(addr, stream, len, flags, offset);
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return -e.errno;
          }
        }, L: function(timezone, daylight, std_name, dst_name) {
          timezone >>>= 0;
          daylight >>>= 0;
          std_name >>>= 0;
          dst_name >>>= 0;
          var currentYear = (/* @__PURE__ */ new Date()).getFullYear();
          var winter = new Date(currentYear, 0, 1);
          var summer = new Date(currentYear, 6, 1);
          var winterOffset = winter.getTimezoneOffset();
          var summerOffset = summer.getTimezoneOffset();
          var stdTimezoneOffset = Math.max(winterOffset, summerOffset);
          HEAPU32[timezone >>> 2 >>> 0] = stdTimezoneOffset * 60;
          HEAP32[daylight >>> 2 >>> 0] = Number(winterOffset != summerOffset);
          var extractZone = (timezoneOffset) => {
            var sign = timezoneOffset >= 0 ? "-" : "+";
            var absOffset = Math.abs(timezoneOffset);
            var hours = String(Math.floor(absOffset / 60)).padStart(2, "0");
            var minutes = String(absOffset % 60).padStart(2, "0");
            return `UTC${sign}${hours}${minutes}`;
          };
          var winterName = extractZone(winterOffset);
          var summerName = extractZone(summerOffset);
          if (summerOffset < winterOffset) {
            stringToUTF8(winterName, std_name, 17);
            stringToUTF8(summerName, dst_name, 17);
          } else {
            stringToUTF8(winterName, dst_name, 17);
            stringToUTF8(summerName, std_name, 17);
          }
        }, S: function(clk_id, ignored_precision, ptime) {
          ignored_precision = bigintToI53Checked(ignored_precision);
          ptime >>>= 0;
          if (!checkWasiClock(clk_id)) return 28;
          var now;
          if (clk_id === 0) now = _emscripten_date_now();
          else if (1) now = _emscripten_get_now();
          else return 52;
          var nsec = Math.round(now * 1e6);
          HEAP64[ptime >>> 3 >>> 0] = BigInt(nsec);
          return 0;
        }, C: _emscripten_date_now, G: function(requestedSize) {
          requestedSize >>>= 0;
          var oldSize = HEAPU8.length;
          var maxHeapSize = getHeapMax();
          if (requestedSize > maxHeapSize) return false;
          for (var cutDown = 1; cutDown <= 4; cutDown *= 2) {
            var overGrownHeapSize = oldSize * (1 + 0.2 / cutDown);
            overGrownHeapSize = Math.min(overGrownHeapSize, requestedSize + 100663296);
            var newSize = Math.min(maxHeapSize, alignMemory(Math.max(requestedSize, overGrownHeapSize), 65536));
            var replacement = growMemory(newSize);
            if (replacement) return true;
          }
          return false;
        }, N: function(__environ, environ_buf) {
          __environ >>>= 0;
          environ_buf >>>= 0;
          var bufSize = 0;
          var envp = 0;
          for (var string of getEnvStrings()) {
            var ptr = environ_buf + bufSize;
            HEAPU32[__environ + envp >>> 2 >>> 0] = ptr;
            bufSize += stringToUTF8(string, ptr, 1 / 0) + 1;
            envp += 4;
          }
          return 0;
        }, O: function(penviron_count, penviron_buf_size) {
          penviron_count >>>= 0;
          penviron_buf_size >>>= 0;
          var strings = getEnvStrings();
          HEAPU32[penviron_count >>> 2 >>> 0] = strings.length;
          var bufSize = 0;
          for (var string of strings) bufSize += lengthBytesUTF8(string) + 1;
          HEAPU32[penviron_buf_size >>> 2 >>> 0] = bufSize;
          return 0;
        }, r: function(fd2) {
          try {
            var stream = SYSCALLS.getStreamFromFD(fd2);
            FS.close(stream);
            return 0;
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return e.errno;
          }
        }, z: function(fd2, iov, iovcnt, pnum) {
          iov >>>= 0;
          iovcnt >>>= 0;
          pnum >>>= 0;
          try {
            var stream = SYSCALLS.getStreamFromFD(fd2);
            var num3 = doReadv(stream, iov, iovcnt);
            HEAPU32[pnum >>> 2 >>> 0] = num3;
            return 0;
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return e.errno;
          }
        }, M: function(fd2, offset, whence, newOffset) {
          offset = bigintToI53Checked(offset);
          newOffset >>>= 0;
          try {
            if (isNaN(offset)) return 22;
            var stream = SYSCALLS.getStreamFromFD(fd2);
            FS.llseek(stream, offset, whence);
            HEAP64[newOffset >>> 3 >>> 0] = BigInt(stream.position);
            if (stream.getdents && !offset && whence === 0) stream.getdents = null;
            return 0;
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return e.errno;
          }
        }, A: function(fd2, iov, iovcnt, pnum) {
          iov >>>= 0;
          iovcnt >>>= 0;
          pnum >>>= 0;
          try {
            var stream = SYSCALLS.getStreamFromFD(fd2);
            var num3 = doWritev(stream, iov, iovcnt);
            HEAPU32[pnum >>> 2 >>> 0] = num3;
            return 0;
          } catch (e) {
            if (typeof FS === "undefined" || !(e.name === "ErrnoError")) throw e;
            return e.errno;
          }
        }, F: function(buffer, size) {
          buffer >>>= 0;
          size >>>= 0;
          return randomFill(HEAPU8.subarray(buffer >>> 0, buffer + size >>> 0));
        } };
        function applySignatureConversions(wasmExports2) {
          var makeWrapper_pp = (f) => (a0) => f(a0) >>> 0;
          var makeWrapper_p = (f) => () => f() >>> 0;
          var origExports = wasmExports2;
          wasmExports2 = {};
          wasmExports2["Z"] = makeWrapper_pp(origExports["Z"]);
          wasmExports2["$"] = makeWrapper_pp(origExports["$"]);
          wasmExports2["ba"] = /* @__PURE__ */ ((f) => (a0, a1) => f(a0, a1) >>> 0)(origExports["ba"]);
          wasmExports2["ca"] = makeWrapper_p(origExports["ca"]);
          wasmExports2["emscripten_stack_get_base"] = makeWrapper_p(origExports["emscripten_stack_get_base"]);
          wasmExports2["emscripten_stack_get_free"] = makeWrapper_p(origExports["emscripten_stack_get_free"]);
          wasmExports2["_emscripten_stack_alloc"] = makeWrapper_pp(origExports["_emscripten_stack_alloc"]);
          wasmExports2["ga"] = makeWrapper_p(origExports["ga"]);
          Object.setPrototypeOf(wasmExports2, origExports);
          return wasmExports2;
        }
        function stackCheckInit() {
          _emscripten_stack_init();
          writeStackCookie();
        }
        var wasmExports;
        wasmExports = await (async function() {
          function receiveInstance(instance) {
            wasmExports = instance.exports;
            wasmExports = applySignatureConversions(wasmExports);
            assignWasmExports(wasmExports);
            updateMemoryViews();
            return wasmExports;
          }
          var info = getWasmImports();
          var instantiateWasm = Module["instantiateWasm"];
          if (instantiateWasm) return new Promise((resolve) => {
            instantiateWasm(info, (inst) => resolve(receiveInstance(inst)));
          });
          wasmBinaryFile ??= findWasmBinary();
          var result = await instantiateAsync(void 0, wasmBinaryFile, info);
          var exports2 = (function(result2) {
            return receiveInstance(result2["instance"]);
          })(result);
          return exports2;
        })();
        await (async function() {
          stackCheckInit();
          preRun();
          if (runDependencies) await resolveRunDependencies();
          var setStatus = Module["setStatus"];
          if (setStatus) {
            setStatus("Running...");
            await new Promise((resolve) => setTimeout(resolve, 1));
            setTimeout(setStatus, 1, "");
          }
          if (ABORT) return;
          initRuntime();
          Module["onRuntimeInitialized"]?.();
          postRun();
        })();
        ;
        return Module;
      };
    })();
    if (typeof exports === "object" && typeof module === "object") {
      module.exports = initRDKitModule;
      module.exports.default = initRDKitModule;
    } else if (typeof define === "function" && define["amd"]) define([], () => initRDKitModule);
  }
});

// src/host.js
import { readFileSync } from "node:fs";
import { basename, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash, randomUUID } from "node:crypto";

// node_modules/fflate/esm/browser.js
var u8 = Uint8Array;
var u16 = Uint16Array;
var i32 = Int32Array;
var fleb = new u8([
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0,
  /* unused */
  0,
  0,
  /* impossible */
  0
]);
var fdeb = new u8([
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13,
  /* unused */
  0,
  0
]);
var clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]);
var freb = function(eb, start) {
  var b = new u16(31);
  for (var i2 = 0; i2 < 31; ++i2) {
    b[i2] = start += 1 << eb[i2 - 1];
  }
  var r = new i32(b[30]);
  for (var i2 = 1; i2 < 30; ++i2) {
    for (var j = b[i2]; j < b[i2 + 1]; ++j) {
      r[j] = j - b[i2] << 5 | i2;
    }
  }
  return { b, r };
};
var _a = freb(fleb, 2);
var fl = _a.b;
var revfl = _a.r;
fl[28] = 258, revfl[258] = 28;
var _b = freb(fdeb, 0);
var fd = _b.b;
var revfd = _b.r;
var rev = new u16(32768);
for (i = 0; i < 32768; ++i) {
  x = (i & 43690) >> 1 | (i & 21845) << 1;
  x = (x & 52428) >> 2 | (x & 13107) << 2;
  x = (x & 61680) >> 4 | (x & 3855) << 4;
  rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
}
var x;
var i;
var hMap = (function(cd, mb, r) {
  var s = cd.length;
  var i2 = 0;
  var l = new u16(mb);
  for (; i2 < s; ++i2) {
    if (cd[i2])
      ++l[cd[i2] - 1];
  }
  var le = new u16(mb);
  for (i2 = 1; i2 < mb; ++i2) {
    le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
  }
  var co;
  if (r) {
    co = new u16(1 << mb);
    var rvb = 15 - mb;
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        var sv = i2 << 4 | cd[i2];
        var r_1 = mb - cd[i2];
        var v = le[cd[i2] - 1]++ << r_1;
        for (var m = v | (1 << r_1) - 1; v <= m; ++v) {
          co[rev[v] >> rvb] = sv;
        }
      }
    }
  } else {
    co = new u16(s);
    for (i2 = 0; i2 < s; ++i2) {
      if (cd[i2]) {
        co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2];
      }
    }
  }
  return co;
});
var flt = new u8(288);
for (i = 0; i < 144; ++i)
  flt[i] = 8;
var i;
for (i = 144; i < 256; ++i)
  flt[i] = 9;
var i;
for (i = 256; i < 280; ++i)
  flt[i] = 7;
var i;
for (i = 280; i < 288; ++i)
  flt[i] = 8;
var i;
var fdt = new u8(32);
for (i = 0; i < 32; ++i)
  fdt[i] = 5;
var i;
var flm = /* @__PURE__ */ hMap(flt, 9, 0);
var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
var fdm = /* @__PURE__ */ hMap(fdt, 5, 0);
var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1);
var max = function(a) {
  var m = a[0];
  for (var i2 = 1; i2 < a.length; ++i2) {
    if (a[i2] > m)
      m = a[i2];
  }
  return m;
};
var bits = function(d, p, m) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
};
var bits16 = function(d, p) {
  var o = p / 8 | 0;
  return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
};
var shft = function(p) {
  return (p + 7) / 8 | 0;
};
var slc = function(v, s, e) {
  if (s == null || s < 0)
    s = 0;
  if (e == null || e > v.length)
    e = v.length;
  return new u8(v.subarray(s, e));
};
var ec = [
  "unexpected EOF",
  "invalid block type",
  "invalid length/literal",
  "invalid distance",
  "stream finished",
  "no stream handler",
  ,
  // determined by compression function
  "no callback",
  "invalid UTF-8 data",
  "invalid extra field",
  "date not in range 1980-2099",
  "filename too long",
  "stream finishing",
  "invalid zip data",
  // determined by unknown compression method
  "comment too long"
];
var err = function(ind, msg, nt) {
  var e = new Error(msg || ec[ind]);
  e.code = ind;
  if (Error.captureStackTrace)
    Error.captureStackTrace(e, err);
  if (!nt)
    throw e;
  return e;
};
var inflt = function(dat, st, buf, dict) {
  var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8;
  var noBuf = !buf, fst = st.i;
  var resize = noBuf || fst != 2;
  var final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
  if (!sl || final && !lm)
    return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
  if (noBuf)
    buf = new u8(sl * 3);
  var cbuf = function(l2) {
    var bl = buf.length;
    if (l2 > bl) {
      var nbuf = new u8(Math.max(bl * 2, l2));
      nbuf.set(buf);
      buf = nbuf;
    }
  };
  do {
    if (!lm) {
      final = bits(dat, pos, 1);
      var type = bits(dat, pos + 1, 3);
      pos += 3;
      if (!type) {
        var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
        if (t > sl) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + l);
        buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt);
        st.b = bt += l, st.p = pos = t * 8, st.f = final;
        continue;
      } else if (type == 1)
        lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
      else if (type == 2) {
        var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4;
        var tl = hLit + bits(dat, pos + 5, 31) + 1;
        pos += 14;
        var ldt = new u8(tl);
        var clt = new u8(19);
        for (var i2 = 0; i2 < hcLen; ++i2) {
          clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
        }
        pos += hcLen * 3;
        var clb = max(clt), clbmsk = (1 << clb) - 1;
        var clm = hMap(clt, clb, 1);
        for (var i2 = 0; i2 < tl; ) {
          var r = clm[bits(dat, pos, clbmsk)];
          pos += r & 15;
          var s = r >> 4;
          if (s < 16) {
            ldt[i2++] = s;
          } else {
            var c = 0, n = 0;
            if (s == 16)
              n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1];
            else if (s == 17)
              n = 3 + bits(dat, pos, 7), pos += 3;
            else if (s == 18)
              n = 11 + bits(dat, pos, 127), pos += 7;
            while (n--)
              ldt[i2++] = c;
          }
        }
        var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
        lbt = max(lt);
        dbt = max(dt);
        lm = hMap(lt, lbt, 1);
        dm = hMap(dt, dbt, 1);
      } else
        err(1);
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
    }
    if (resize)
      cbuf(bt + 131072);
    var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1;
    var lpos = pos;
    for (; ; lpos = pos) {
      var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
      pos += c & 15;
      if (pos > tbts) {
        if (fst)
          err(0);
        break;
      }
      if (!c)
        err(2);
      if (sym < 256)
        buf[bt++] = sym;
      else if (sym == 256) {
        lpos = pos, lm = null;
        break;
      } else {
        var add = sym - 254;
        if (sym > 264) {
          var i2 = sym - 257, b = fleb[i2];
          add = bits(dat, pos, (1 << b) - 1) + fl[i2];
          pos += b;
        }
        var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
        if (!d)
          err(3);
        pos += d & 15;
        var dt = fd[dsym];
        if (dsym > 3) {
          var b = fdeb[dsym];
          dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
        }
        if (pos > tbts) {
          if (fst)
            err(0);
          break;
        }
        if (resize)
          cbuf(bt + 131072);
        var end = bt + add;
        if (bt < dt) {
          var shift = dl - dt, dend = Math.min(dt, end);
          if (shift + bt < 0)
            err(3);
          for (; bt < dend; ++bt)
            buf[bt] = dict[shift + bt];
        }
        for (; bt < end; ++bt)
          buf[bt] = buf[bt - dt];
      }
    }
    st.l = lm, st.p = lpos, st.b = bt, st.f = final;
    if (lm)
      final = 1, st.m = lbt, st.d = dm, st.n = dbt;
  } while (!final && (resize || bt < buf.length));
  return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
};
var wbits = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
};
var wbits16 = function(d, p, v) {
  v <<= p & 7;
  var o = p / 8 | 0;
  d[o] |= v;
  d[o + 1] |= v >> 8;
  d[o + 2] |= v >> 16;
};
var hTree = function(d, mb) {
  var t = [];
  for (var i2 = 0; i2 < d.length; ++i2) {
    if (d[i2])
      t.push({ s: i2, f: d[i2] });
  }
  var s = t.length;
  var t2 = t.slice();
  if (s <= 1) {
    var c = s && t[0].s;
    var v = new u8(c + 1);
    v[c] = 1;
    return { t: v, l: 1 };
  }
  t.sort(function(a, b) {
    return a.f - b.f;
  });
  t.push({ s: -1, f: 25001 });
  var l = t[0], r = t[1], i0 = 0, i1 = 1, i22 = 2;
  t[0] = { s: -1, f: l.f + r.f, l, r };
  while (i1 != s - 1) {
    l = t[t[i0].f < t[i22].f ? i0++ : i22++];
    r = t[i0 != i1 && t[i0].f < t[i22].f ? i0++ : i22++];
    t[i1++] = { s: -1, f: l.f + r.f, l, r };
  }
  var maxSym = t2[0].s;
  for (var i2 = 1; i2 < s; ++i2) {
    if (t2[i2].s > maxSym)
      maxSym = t2[i2].s;
  }
  var tr = new u16(maxSym + 1);
  var mbt = ln(t[i1 - 1], tr, 0);
  if (mbt > mb) {
    var i2 = 0, dt = 0;
    var lft = mbt - mb, cst = 1 << lft;
    t2.sort(function(a, b) {
      return tr[b.s] - tr[a.s] || a.f - b.f;
    });
    for (; i2 < s; ++i2) {
      var i2_1 = t2[i2].s;
      if (tr[i2_1] > mb) {
        dt += cst - (1 << mbt - tr[i2_1]);
        tr[i2_1] = mb;
      } else
        break;
    }
    dt >>= lft;
    while (dt > 0) {
      var i2_2 = t2[i2].s;
      if (tr[i2_2] < mb)
        dt -= 1 << mb - tr[i2_2]++ - 1;
      else
        ++i2;
    }
    for (; i2 >= 0 && dt; --i2) {
      var i2_3 = t2[i2].s;
      if (tr[i2_3] == mb) {
        --tr[i2_3];
        ++dt;
      }
    }
    mbt = mb;
  }
  return { t: new u8(tr), l: mbt };
};
var ln = function(n, l, d) {
  return n.s == -1 ? Math.max(ln(n.l, l, d + 1), ln(n.r, l, d + 1)) : l[n.s] = d;
};
var lc = function(c) {
  var s = c.length;
  while (s && !c[--s])
    ;
  var cl = new u16(++s);
  var cli = 0, cln = c[0], cls = 1;
  var w = function(v) {
    cl[cli++] = v;
  };
  for (var i2 = 1; i2 <= s; ++i2) {
    if (c[i2] == cln && i2 != s)
      ++cls;
    else {
      if (!cln && cls > 2) {
        for (; cls > 138; cls -= 138)
          w(32754);
        if (cls > 2) {
          w(cls > 10 ? cls - 11 << 5 | 28690 : cls - 3 << 5 | 12305);
          cls = 0;
        }
      } else if (cls > 3) {
        w(cln), --cls;
        for (; cls > 6; cls -= 6)
          w(8304);
        if (cls > 2)
          w(cls - 3 << 5 | 8208), cls = 0;
      }
      while (cls--)
        w(cln);
      cls = 1;
      cln = c[i2];
    }
  }
  return { c: cl.subarray(0, cli), n: s };
};
var clen = function(cf, cl) {
  var l = 0;
  for (var i2 = 0; i2 < cl.length; ++i2)
    l += cf[i2] * cl[i2];
  return l;
};
var wfblk = function(out, pos, dat) {
  var s = dat.length;
  var o = shft(pos + 2);
  out[o] = s;
  out[o + 1] = s >> 8;
  out[o + 2] = out[o] ^ 255;
  out[o + 3] = out[o + 1] ^ 255;
  for (var i2 = 0; i2 < s; ++i2)
    out[o + i2 + 4] = dat[i2];
  return (o + 4 + s) * 8;
};
var wblk = function(dat, out, final, syms, lf, df, eb, li, bs, bl, p) {
  wbits(out, p++, final);
  ++lf[256];
  var _a2 = hTree(lf, 15), dlt = _a2.t, mlb = _a2.l;
  var _b2 = hTree(df, 15), ddt = _b2.t, mdb = _b2.l;
  var _c = lc(dlt), lclt = _c.c, nlc = _c.n;
  var _d = lc(ddt), lcdt = _d.c, ndc = _d.n;
  var lcfreq = new u16(19);
  for (var i2 = 0; i2 < lclt.length; ++i2)
    ++lcfreq[lclt[i2] & 31];
  for (var i2 = 0; i2 < lcdt.length; ++i2)
    ++lcfreq[lcdt[i2] & 31];
  var _e = hTree(lcfreq, 7), lct = _e.t, mlcb = _e.l;
  var nlcc = 19;
  for (; nlcc > 4 && !lct[clim[nlcc - 1]]; --nlcc)
    ;
  var flen = bl + 5 << 3;
  var ftlen = clen(lf, flt) + clen(df, fdt) + eb;
  var dtlen = clen(lf, dlt) + clen(df, ddt) + eb + 14 + 3 * nlcc + clen(lcfreq, lct) + 2 * lcfreq[16] + 3 * lcfreq[17] + 7 * lcfreq[18];
  if (bs >= 0 && flen <= ftlen && flen <= dtlen)
    return wfblk(out, p, dat.subarray(bs, bs + bl));
  var lm, ll, dm, dl;
  wbits(out, p, 1 + (dtlen < ftlen)), p += 2;
  if (dtlen < ftlen) {
    lm = hMap(dlt, mlb, 0), ll = dlt, dm = hMap(ddt, mdb, 0), dl = ddt;
    var llm = hMap(lct, mlcb, 0);
    wbits(out, p, nlc - 257);
    wbits(out, p + 5, ndc - 1);
    wbits(out, p + 10, nlcc - 4);
    p += 14;
    for (var i2 = 0; i2 < nlcc; ++i2)
      wbits(out, p + 3 * i2, lct[clim[i2]]);
    p += 3 * nlcc;
    var lcts = [lclt, lcdt];
    for (var it = 0; it < 2; ++it) {
      var clct = lcts[it];
      for (var i2 = 0; i2 < clct.length; ++i2) {
        var len = clct[i2] & 31;
        wbits(out, p, llm[len]), p += lct[len];
        if (len > 15)
          wbits(out, p, clct[i2] >> 5 & 127), p += clct[i2] >> 12;
      }
    }
  } else {
    lm = flm, ll = flt, dm = fdm, dl = fdt;
  }
  for (var i2 = 0; i2 < li; ++i2) {
    var sym = syms[i2];
    if (sym > 255) {
      var len = sym >> 18 & 31;
      wbits16(out, p, lm[len + 257]), p += ll[len + 257];
      if (len > 7)
        wbits(out, p, sym >> 23 & 31), p += fleb[len];
      var dst = sym & 31;
      wbits16(out, p, dm[dst]), p += dl[dst];
      if (dst > 3)
        wbits16(out, p, sym >> 5 & 8191), p += fdeb[dst];
    } else {
      wbits16(out, p, lm[sym]), p += ll[sym];
    }
  }
  wbits16(out, p, lm[256]);
  return p + ll[256];
};
var deo = /* @__PURE__ */ new i32([65540, 131080, 131088, 131104, 262176, 1048704, 1048832, 2114560, 2117632]);
var et = /* @__PURE__ */ new u8(0);
var dflt = function(dat, lvl, plvl, pre, post, st) {
  var s = st.z == null ? dat.length : st.z;
  var o = new u8(pre + s + 5 * (1 + Math.ceil(s / 7e3)) + post);
  var w = o.subarray(pre, o.length - post);
  var lst = st.l;
  var pos = (st.r || 0) & 7, wi = st.w || 0;
  if (lvl) {
    if (pos)
      w[0] = st.r >> 3;
    var opt = deo[lvl - 1];
    var n = opt >> 13, c = opt & 8191;
    var msk_1 = (1 << plvl) - 1;
    var prev = st.p || new u16(32768), head = st.h || new u16(msk_1 + 1);
    var bs1_1 = Math.ceil(plvl / 3), bs2_1 = 2 * bs1_1;
    var hsh = function(i3) {
      return (dat[i3] ^ dat[i3 + 1] << bs1_1 ^ dat[i3 + 2] << bs2_1) & msk_1;
    };
    var syms = new i32(25e3);
    var lf = new u16(288), df = new u16(32);
    var lc_1 = 0, eb = 0, i2 = st.i || 0, li = 0, bs = wi;
    for (; i2 + 2 < s; ++i2) {
      var hv = hsh(i2);
      var imod = i2 & 32767, pimod = head[hv];
      prev[imod] = pimod;
      head[hv] = imod;
      if (wi <= i2) {
        var rem = s - i2;
        if ((lc_1 > 7e3 || li > 24576) && (rem > 423 || !lst)) {
          pos = wblk(dat, w, 0, syms, lf, df, eb, li, bs, i2 - bs, pos);
          li = lc_1 = eb = 0, bs = i2;
          for (var j = 0; j < 286; ++j)
            lf[j] = 0;
          for (var j = 0; j < 30; ++j)
            df[j] = 0;
        }
        var l = 2, d = 0, ch_1 = c, dif = imod - pimod & 32767;
        if (rem > 2 && hv == hsh(i2 - dif)) {
          var maxn = Math.min(n, rem) - 1;
          var maxd = Math.min(32767, i2);
          var ml = Math.min(258, rem);
          while (dif <= maxd && --ch_1 && imod != pimod) {
            if (dat[i2 + l] == dat[i2 + l - dif]) {
              var nl = 0;
              for (; nl < ml && dat[i2 + nl] == dat[i2 + nl - dif]; ++nl)
                ;
              if (nl > l) {
                l = nl, d = dif;
                if (nl > maxn)
                  break;
                var mmd = Math.min(dif, nl - 2);
                var md = 0;
                for (var j = 0; j < mmd; ++j) {
                  var ti = i2 - dif + j & 32767;
                  var pti = prev[ti];
                  var cd = ti - pti & 32767;
                  if (cd > md)
                    md = cd, pimod = ti;
                }
              }
            }
            imod = pimod, pimod = prev[imod];
            dif += imod - pimod & 32767;
          }
        }
        if (d) {
          syms[li++] = 268435456 | revfl[l] << 18 | revfd[d];
          var lin = revfl[l] & 31, din = revfd[d] & 31;
          eb += fleb[lin] + fdeb[din];
          ++lf[257 + lin];
          ++df[din];
          wi = i2 + l;
          ++lc_1;
        } else {
          syms[li++] = dat[i2];
          ++lf[dat[i2]];
        }
      }
    }
    for (i2 = Math.max(i2, wi); i2 < s; ++i2) {
      syms[li++] = dat[i2];
      ++lf[dat[i2]];
    }
    pos = wblk(dat, w, lst, syms, lf, df, eb, li, bs, i2 - bs, pos);
    if (!lst) {
      st.r = pos & 7 | w[pos / 8 | 0] << 3;
      pos -= 7;
      st.h = head, st.p = prev, st.i = i2;
    }
  } else {
    var z = Math.max(s, wi + lst);
    for (var i2 = wi; i2 < z; i2 += 65535) {
      var e = i2 + 65535;
      if (e >= s) {
        w[pos / 8 | 0] = lst;
        e = s;
      }
      pos = wfblk(w, pos + 1, dat.subarray(i2, e));
    }
    st.i = s;
  }
  return slc(o, 0, pre + shft(pos) + post);
};
var crct = /* @__PURE__ */ (function() {
  var t = new Int32Array(256);
  for (var i2 = 0; i2 < 256; ++i2) {
    var c = i2, k = 9;
    while (--k)
      c = (c & 1 && -306674912) ^ c >>> 1;
    t[i2] = c;
  }
  return t;
})();
var crc = function() {
  var c = -1;
  return {
    p: function(d) {
      var cr = c;
      for (var i2 = 0; i2 < d.length; ++i2)
        cr = crct[cr & 255 ^ d[i2]] ^ cr >>> 8;
      c = cr;
    },
    d: function() {
      return ~c;
    }
  };
};
var dopt = function(dat, opt, pre, post, st) {
  if (!st) {
    st = { l: 1 };
    if (opt.dictionary) {
      var dict = opt.dictionary.subarray(-32768);
      var newDat = new u8(dict.length + dat.length);
      newDat.set(dict);
      newDat.set(dat, dict.length);
      dat = newDat;
      st.w = dict.length;
    }
  }
  return dflt(dat, opt.level == null ? 6 : opt.level, opt.mem == null ? st.l ? Math.ceil(Math.max(8, Math.min(13, Math.log(dat.length))) * 1.5) : 20 : 12 + opt.mem, pre, post, st);
};
var mrg = function(a, b) {
  var o = {};
  for (var k in a)
    o[k] = a[k];
  for (var k in b)
    o[k] = b[k];
  return o;
};
var b2 = function(d, b) {
  return d[b] | d[b + 1] << 8;
};
var b4 = function(d, b) {
  return (d[b] | d[b + 1] << 8 | d[b + 2] << 16 | d[b + 3] << 24) >>> 0;
};
var b8 = function(d, b) {
  return b4(d, b) + b4(d, b + 4) * 4294967296;
};
var wbytes = function(d, b, v) {
  for (; v; ++b)
    d[b] = v, v >>>= 8;
};
var wbytes8 = function(d, b, v) {
  for (; v; ++b)
    v -= d[b] = v % 256, v /= 256;
};
var gzs = function(d) {
  if (d[0] != 31 || d[1] != 139 || d[2] != 8)
    err(6, "invalid gzip data");
  var flg = d[3];
  var st = 10;
  if (flg & 4)
    st += (d[10] | d[11] << 8) + 2;
  for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d[st++])
    ;
  return st + (flg & 2);
};
var gzl = function(d) {
  var l = d.length;
  return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
};
function deflateSync(data, opts) {
  return dopt(data, opts || {}, 0, 0);
}
function inflateSync(data, opts) {
  return inflt(data, { i: 2 }, opts && opts.out, opts && opts.dictionary);
}
function gunzipSync(data, opts) {
  var st = gzs(data), sc = data.length - st - 8, su = gzl(data);
  if (sc < 0 || su > sc * 1032)
    err(6, "invalid gzip data");
  return inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u8(su), opts && opts.dictionary);
}
var fltn = function(d, p, t, o) {
  for (var k in d) {
    var val = d[k], n = p + k, op = o;
    if (Array.isArray(val))
      op = mrg(o, val[1]), val = val[0];
    if (ArrayBuffer.isView(val))
      t[n] = [val, op];
    else {
      t[n += "/"] = [new u8(0), op];
      fltn(val, n, t, o);
    }
  }
};
var te = typeof TextEncoder != "undefined" && /* @__PURE__ */ new TextEncoder();
var td = typeof TextDecoder != "undefined" && /* @__PURE__ */ new TextDecoder();
var tds = 0;
try {
  td.decode(et, { stream: true });
  tds = 1;
} catch (e) {
}
var dutf8 = function(d) {
  for (var r = "", i2 = 0; ; ) {
    var c = d[i2++];
    var eb = (c > 127) + (c > 223) + (c > 239);
    if (i2 + eb > d.length)
      return { s: r, r: slc(d, i2 - 1) };
    if (!eb)
      r += String.fromCharCode(c);
    else if (eb == 3) {
      c = ((c & 15) << 18 | (d[i2++] & 63) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63) - 65536, r += String.fromCharCode(55296 | c >> 10, 56320 | c & 1023);
    } else if (eb & 1)
      r += String.fromCharCode((c & 31) << 6 | d[i2++] & 63);
    else
      r += String.fromCharCode((c & 15) << 12 | (d[i2++] & 63) << 6 | d[i2++] & 63);
  }
};
function strToU8(str3, latin1) {
  if (latin1) {
    var ar_1 = new u8(str3.length);
    for (var i2 = 0; i2 < str3.length; ++i2)
      ar_1[i2] = str3.charCodeAt(i2);
    return ar_1;
  }
  if (te)
    return te.encode(str3);
  var l = str3.length;
  var ar = new u8(str3.length + (str3.length >> 1));
  var ai = 0;
  var w = function(v) {
    ar[ai++] = v;
  };
  for (var i2 = 0; i2 < l; ++i2) {
    if (ai + 5 > ar.length) {
      var n = new u8(ai + 8 + (l - i2 << 1));
      n.set(ar);
      ar = n;
    }
    var c = str3.charCodeAt(i2);
    if (c < 128 || latin1)
      w(c);
    else if (c < 2048)
      w(192 | c >> 6), w(128 | c & 63);
    else if (c > 55295 && c < 57344)
      c = 65536 + ((c & 1023) << 10) | str3.charCodeAt(++i2) & 1023, w(240 | c >> 18), w(128 | c >> 12 & 63), w(128 | c >> 6 & 63), w(128 | c & 63);
    else
      w(224 | c >> 12), w(128 | c >> 6 & 63), w(128 | c & 63);
  }
  return slc(ar, 0, ai);
}
function strFromU8(dat, latin1) {
  if (latin1) {
    var r = "";
    for (var i2 = 0; i2 < dat.length; i2 += 16384)
      r += String.fromCharCode.apply(null, dat.subarray(i2, i2 + 16384));
    return r;
  } else if (td) {
    return td.decode(dat);
  } else {
    var _a2 = dutf8(dat), s = _a2.s, r = _a2.r;
    if (r.length)
      err(8);
    return s;
  }
}
var slzh = function(d, b) {
  return b + 30 + b2(d, b + 26) + b2(d, b + 28);
};
var dzs = function(d, u, c) {
  return u ? strFromU8(d) : c ? c(d) : strFromU8(d, true);
};
var rzd = function(e) {
  return new Date((e >> 25) + 1980, (e >> 21 & 15) - 1, e >> 16 & 31, e >> 11 & 31, e >> 5 & 63, (e & 31) << 1);
};
var zh = function(d, b, c) {
  var fnl = b2(d, b + 28), efl = b2(d, b + 30), fn = dzs(d.subarray(b + 46, b + 46 + fnl), b2(d, b + 8) & 2048, c), es = b + 46 + fnl;
  var _a2 = z64hs(d, es, efl, b4(d, b + 20), b4(d, b + 24), b4(d, b + 42)), sc = _a2[0], su = _a2[1], off = _a2[2];
  return [b2(d, b + 10), rzd(b4(d, b + 12)), sc, su, fn, es + efl + b2(d, b + 32), b4(d, b + 38), off];
};
var z64hs = function(d, b, l, sc, su, off) {
  var nsc = sc == 4294967295, nsu = su == 4294967295, noff = off == 4294967295, e = b + l;
  var nf = nsc + nsu + noff;
  if (nf) {
    for (; b + 4 < e; b += 4 + b2(d, b + 2)) {
      if (b2(d, b) == 1) {
        return [
          nsc ? b8(d, b + 4 + 8 * nsu) : sc,
          nsu ? b8(d, b + 4) : su,
          noff ? b8(d, b + 4 + 8 * (nsu + nsc)) : off,
          1
        ];
      }
    }
  }
  return [sc, su, off, 0];
};
var exfl = function(ex) {
  var le = 0;
  if (ex) {
    for (var k in ex) {
      var l = ex[k].length;
      le += l + 4;
    }
  }
  if (le > 65535)
    err(9);
  return le;
};
var z64es = function(su, sc, lh) {
  return Math.max(su, sc, lh) > 4294967295 ? lh < 0 ? 20 : 28 : 0;
};
var wzh = function(d, b, f, fn, u, c, ce, co) {
  var fl2 = fn.length, col = co && co.length;
  var ex = f.extra, su = f.size;
  if (ex && ex[1])
    err(9);
  wbytes(d, b, ce >= 0 ? 33639248 : 67324752), b += 4;
  if (ce >= 0)
    d[b++] = 20, d[b++] = f.os;
  d[b] = 20, b += 2;
  d[b++] = f.flag << 1 | (c < 0 && 8), d[b++] = u && 8;
  d[b++] = f.compression, d[b++] = f.compression >> 8;
  var dt = new Date(f.mtime == null ? Date.now() : f.mtime), y = dt.getFullYear() - 1980;
  if (y < 0 || y > 119)
    err(10);
  wbytes(d, b, y << 25 | dt.getMonth() + 1 << 21 | dt.getDate() << 16 | dt.getHours() << 11 | dt.getMinutes() << 5 | dt.getSeconds() >> 1), b += 4;
  if (c >= 0) {
    var z64s = z64es(su, c, ce);
    if (z64s) {
      var z64e = new u8(z64s - 4);
      ex = mrg(ex || {}, { 1: z64e });
      wbytes8(z64e, 0, su);
      wbytes8(z64e, 8, c);
      if (ce >= 0) {
        wbytes8(z64e, 16, ce);
        ce = 4294967295;
      }
      su = c = 4294967295;
    }
    wbytes(d, b, f.crc);
    wbytes(d, b + 4, c);
    wbytes(d, b + 8, su);
  }
  wbytes(d, b + 12, fl2);
  wbytes(d, b + 14, exfl(ex)), b += 16;
  if (ce >= 0) {
    wbytes(d, b, col);
    wbytes(d, b + 6, f.attrs);
    wbytes(d, b + 10, ce), b += 14;
  }
  d.set(fn, b);
  b += fl2;
  for (var k in ex) {
    var exf = ex[k], l = exf.length;
    wbytes(d, b, +k);
    wbytes(d, b + 2, l);
    d.set(exf, b + 4), b += 4 + l;
  }
  if (col)
    d.set(co, b), b += col;
  return b;
};
var zfl = function(c, e) {
  return c > 65535 || e > 4294967295 ? 98 : 22;
};
var wzf = function(o, b, p, c, d, e) {
  if (c > 65535 || e > 4294967295) {
    wbytes(o, b, 101075792);
    o[b + 4] = 44;
    o[b + 12] = o[b + 14] = 45;
    wbytes8(o, b + 24, c);
    wbytes8(o, b + 32, c);
    wbytes8(o, b + 40, d);
    wbytes8(o, b + 48, e);
    wbytes(o, b + 56, 117853008);
    wbytes8(o, b + 64, b + p);
    o[b + 72] = 1;
    c = 65535, d = e = 4294967295, b += 76;
  }
  wbytes(o, b, 101010256);
  wbytes(o, b + 8, c);
  wbytes(o, b + 10, c);
  wbytes(o, b + 12, d);
  wbytes(o, b + 16, e);
};
function zipSync(data, opts) {
  if (!opts)
    opts = {};
  var r = /* @__PURE__ */ Object.create(null);
  var files = [];
  fltn(data, "", r, opts);
  var o = 0;
  var tot = 0;
  for (var fn in r) {
    var _a2 = r[fn], file = _a2[0], p = _a2[1];
    var compression = p.level == 0 ? 0 : 8;
    var f = strToU8(fn), s = f.length;
    var com = p.comment, m = com && strToU8(com), ms = m ? m.length : 0;
    var exl = exfl(p.extra);
    if (s > 65535)
      err(11);
    if (ms > 65535)
      err(15);
    var d = compression ? deflateSync(file, p) : file, l = d.length;
    var c = crc();
    c.p(file);
    files.push(mrg(p, {
      size: file.length,
      crc: c.d(),
      c: d,
      f,
      m,
      u: s != fn.length || m && com.length != ms,
      o,
      compression
    }));
    var linc = 30 + s + exl + z64es(file.length, l, -1) + l;
    tot += linc + 46 + s + exl + z64es(file.length, l, o) + ms;
    o += linc;
  }
  var out = new u8(tot + zfl(files.length, o)), oe = o, cdl = tot - o;
  for (var i2 = 0; i2 < files.length; ++i2) {
    var f = files[i2];
    out.set(f.c, wzh(out, f.o, f, f.f, f.u, f.c.length, -1));
    o = wzh(out, o, f, f.f, f.u, f.c.length, f.o, f.m);
  }
  wzf(out, o, 0, files.length, cdl, oe);
  return out;
}
function unzipSync(data, opts) {
  var files = /* @__PURE__ */ Object.create(null);
  var l = data.length;
  var e = l - 22;
  for (; b4(data, e) != 101010256; --e) {
    if (e < 0 || l - e > 65558)
      err(13);
  }
  ;
  var c = b2(data, e + 8);
  var o = b4(data, e + 16);
  if (b4(data, e - 20) == 117853008) {
    var ze = b8(data, e - 12);
    if (b4(data, ze) == 101075792) {
      c = b4(data, ze + 32);
      o = b8(data, ze + 48);
    }
  }
  if (!c)
    return files;
  var fltr = opts && opts.filter;
  var fnd = opts && opts.filenameDecoder;
  for (var i2 = 0; i2 < c; ++i2) {
    var _a2 = zh(data, o, fnd), c_1 = _a2[0], mtm = _a2[1], sc = _a2[2], su = _a2[3], fn = _a2[4], no = _a2[5], ea = _a2[6], off = _a2[7], b = slzh(data, off);
    o = no;
    if (o > l || b + sc > l || c_1 == 8 && su > sc * 1032)
      err(13);
    if (!fltr || fltr({
      name: fn,
      compression: c_1,
      mtime: mtm,
      attrs: ea,
      size: sc,
      originalSize: su
    })) {
      if (!c_1)
        files[fn] = slc(data, b, b + sc);
      else if (c_1 == 8)
        files[fn] = inflateSync(data.subarray(b, b + sc), { out: new u8(su) });
      else
        err(14, "unknown compression type " + c_1);
    }
  }
  return files;
}

// src/chemistry.js
function structure(rd, text4, draw = false) {
  if (!text4 || text4.length > 18e4) throw Error("结构为空或超长");
  let mol;
  try {
    mol = rd.get_mol(text4, JSON.stringify({ sanitize: true, removeHs: true }));
    if (!mol || !mol.is_valid()) throw Error("无法解析化学结构");
    if (mol.get_num_atoms() > 600) throw Error("结构超过 600 个原子");
    const inchi = mol.get_inchi();
    if (!inchi || !inchi.startsWith("InChI=1S/")) throw Error("无法生成标准 InChI");
    const key2 = rd.get_inchikey_for_inchi(inchi);
    if (!key2) throw Error("无法生成完整结构标识符");
    const smiles = mol.get_smiles();
    const p = JSON.parse(mol.get_descriptors());
    const round = (v, d = 3) => Number.isFinite(v) ? Number(v.toFixed(d)) : void 0;
    const data = {
      key: key2,
      inchi,
      smiles,
      formula: inchi.split("/")[1],
      mw: round(p.amw),
      mass: round(p.exactmw, 6),
      logp: round(p.CrippenClogP),
      tpsa: round(p.tpsa),
      hbd: p.NumHBD,
      hba: p.NumHBA,
      rot: p.NumRotatableBonds,
      rings: p.NumRings,
      heavy: p.NumHeavyAtoms,
      unspecified: p.NumUnspecifiedAtomStereoCenters,
      source: "RDKit " + rd.version() + " 本地结构计算"
    };
    if (draw) {
      const svg = mol.get_svg_with_highlights(
        JSON.stringify({
          width: 460,
          height: 265,
          clearBackground: false,
          bondLineWidth: 2.5,
          padding: 0.06,
          addStereoAnnotation: false
        })
      );
      if (!svg.includes("<svg") || /<script|foreignObject|on[a-z]+=|href\s*=/i.test(svg.replaceAll("version=", "")))
        throw Error("结构图格式无效");
      data.svg = svg.slice(svg.indexOf("<svg")).replaceAll("#000000", "#162F50");
    }
    return data;
  } finally {
    mol?.delete();
  }
}

// src/engine.js
var kinds = {
  auto: "自动识别",
  name: "中文名 / 英文名",
  cas: "CAS 号",
  cid: "PubChem CID",
  chembl: "ChEMBL ID",
  chebi: "ChEBI ID",
  key: "InChIKey",
  smiles: "SMILES",
  inchi: "InChI",
  mol: "MolBlock"
};
var statuses = ["confirmed", "related", "ambiguous", "conflict", "unmatched", "invalid"];
var keyRE = /^[A-Z]{14}-[A-Z]{10}-[A-Z]$/;
var chemRE = /^CHEMBL[1-9]\d{0,10}$/;
var casRE = /^\d{2,7}-\d{2}-\d$/;
var text = (v) => String(v ?? "").normalize("NFKC").replace(/[‐‑‒–−]/g, "-").trim();
var norm = (v) => text(v).replace(/\s+/g, " ").toLowerCase();
function validCas(v) {
  const s = v.replaceAll("-", "");
  return casRE.test(v) && s.slice(0, -1).split("").reverse().reduce((t, c, i2) => t + Number(c) * (i2 + 1), 0) % 10 === Number(s.at(-1));
}
function parseQuery(input, kind2 = "auto") {
  let s = text(input);
  if (!s || s.length > 4096 || /[\u0000-\u001f]/.test(s)) throw Error("请输入一个有效标识，长度不超过 4096。");
  if (!Object.hasOwn(kinds, kind2)) throw Error("输入类型无效");
  if (kind2 === "auto") {
    if (/^(pubchem\s*)?cid[\s:]*\d+$/i.test(s) || /^\d+$/.test(s)) kind2 = "cid";
    else if (/^chembl[\s:]*\d+$/i.test(s)) kind2 = "chembl";
    else if (/^chebi[\s:]*\d+$/i.test(s)) kind2 = "chebi";
    else if (/^cas[\s:]/i.test(s) || casRE.test(s)) kind2 = "cas";
    else if (/^inchikey[\s=:]/i.test(s) || keyRE.test(s.toUpperCase())) kind2 = "key";
    else if (/^InChI=/.test(s)) kind2 = "inchi";
    else if (/^smiles[\s:]/i.test(s)) kind2 = "smiles";
    else kind2 = "name";
  }
  let value = s;
  if (kind2 === "cid") {
    value = s.replace(/^(pubchem\s*)?cid[\s:]*/i, "");
    if (!/^[1-9]\d{0,10}$/.test(value)) throw Error("请检查 PubChem CID 数字。");
  } else if (kind2 === "chembl" || kind2 === "chebi") {
    const no = s.replace(kind2 === "chembl" ? /^chembl[\s:]*/i : /^chebi[\s:]*/i, "");
    if (!/^[1-9]\d{0,10}$/.test(no)) throw Error("请检查数据库编号。");
    value = (kind2 === "chembl" ? "CHEMBL" : "CHEBI:") + no;
  } else if (kind2 === "cas") {
    value = s.replace(/^cas(?:\s*rn)?[\s:]*/i, "");
    if (!validCas(value)) throw Error("CAS 格式或校验位有误，请核对原文。");
  } else if (kind2 === "key") {
    value = s.replace(/^inchikey[\s=:]*/i, "").toUpperCase();
    if (!keyRE.test(value)) throw Error("需要完整的 InChIKey，不能仅凭前 14 位确认结构。");
  } else if (kind2 === "smiles") value = s.replace(/^smiles[\s:]*/i, "");
  else if (kind2 === "inchi" && !s.startsWith("InChI=")) throw Error("InChI 应以 InChI= 开头。");
  return { kind: kind2, value };
}
var plausibleSMILES = (s) => !!s && s.length <= 4096 && !/\s/.test(s) && /^(?:Br|Cl|[BCNOFPSI]|[cnospb]|\[)/.test(s) && /^[A-Za-z@0-9+\\/%=#$.:*()[\]\-]+$/.test(s) && (/[\[\]=#@()]|[cnos]\d/i.test(s) || /^(?:Br|Cl|[BCNOFPSI]|[cnospb]|[0-9./\\-])+$/.test(s));
var displayName = (m) => m?.zh || m?.name || m?.chembl || (m?.cid ? "CID " + m.cid : "本地结构");
var unique = (xs) => [...new Set(xs.filter((x2) => x2 !== void 0 && x2 !== null && x2 !== ""))];
var idOf = (m) => m?.key || m?.chembl || (m?.cid ? "CID" + m.cid : "");
var clues = (m) => [m.zh, m.name, ...m.aliases || [], m.iupac];
var chemKeys = ["cid", "key", "chembl", "cas", "chebi", "smiles", "inchi"];
function createIndex(molecules, rdkit) {
  const map = /* @__PURE__ */ new Map(), forms = /* @__PURE__ */ new Map(), short = [];
  const add = (store, k, m) => {
    const list = store.get(k);
    if (!list) store.set(k, [m]);
    else if (!list.includes(m)) list.push(m);
  };
  for (const m of molecules) {
    for (const k of chemKeys) if (m[k]) add(map, k + ":" + m[k], m);
    if (m.altSmiles) add(map, "smiles:" + m.altSmiles, m);
    for (const c of m.extraCas || []) add(map, "cas:" + c, m);
    if (m.parent && m.parent !== m.key) add(forms, m.parent, m);
    const names2 = unique(clues(m).map(norm));
    for (const n of names2) add(map, "name:" + n, m);
    short.push([
      m,
      [...names2.slice(0, 8), ...["cid", "cas", "chembl", "chebi", "key"].map((k) => norm(m[k]))].filter(
        Boolean
      )
    ]);
  }
  const find = (kind2, value) => map.get(kind2 + ":" + (kind2 === "name" ? norm(value) : value)) || [];
  function related(m) {
    const parent = m.parent || m.key;
    return [...find("key", parent), ...forms.get(parent) || []].filter((x2) => x2.key !== m.key);
  }
  function suggest(s) {
    const q = norm(s);
    if (!q || q.length > 90) return [];
    const ranks = [[], [], [], []];
    for (const [m, a] of short) {
      const i2 = a.findIndex((n) => n.startsWith(q));
      if (i2 >= 0) ranks[a[i2] === q ? 0 : i2 < 2 ? 1 : 2].push(m);
      else if (q.length > 1 && ranks[3].length < 8 && a.some((n) => n.includes(q))) ranks[3].push(m);
    }
    return ranks.flat().slice(0, 7);
  }
  async function lookup2(item) {
    const { input, row = 1, kind: kind2 = "auto", issue, molblock } = item;
    let q, computed;
    const fail3 = (reason) => ({
      row,
      input,
      kind: q?.kind || kind2,
      status: "invalid",
      issue,
      reason,
      match: null,
      candidates: []
    });
    if (issue && !(issue === "structure" && molblock))
      return fail3(
        {
          empty: "空白输入",
          formula: "公式单元格，请先粘贴为值",
          date: "疑似被表格转换为日期",
          error: "单元格含错误",
          structure: "缺少可解析的结构"
        }[issue] || "请检查输入"
      );
    if (kind2 === "auto" && typeof input === "string" && /\s+\|\s+/.test(input)) {
      const parts = input.split(/\s+\|\s+/);
      if (parts.length > 5) return fail3("每行最多核对 5 个标识。");
      const refs = await Promise.all(parts.map((t) => lookup2({ row, input: t })));
      const all = unique(refs.flatMap((r) => r.candidates));
      const good = all.filter((m) => refs.every((r) => r.candidates.some((x2) => idOf(x2) === idOf(m))));
      if (good.length === 1) return { ...matched(row, input, "auto", good, "多项标识指向同一条目") };
      if (refs.some((r) => r.status === "invalid")) return fail3("有标识格式无效，请检查各项输入。");
      const known = unique(refs.filter((r) => r.match).map((r) => idOf(r.match)));
      if (known.length > 1)
        return {
          row,
          input,
          kind: kind2,
          status: "conflict",
          match: null,
          candidates: all,
          reason: "已有标识指向不同结构，已暂停关联活性。"
        };
      if (refs.some((r) => !r.candidates.length))
        return {
          row,
          input,
          kind: kind2,
          parts: refs,
          blockOnline: !!molblock,
          status: "unmatched",
          reason: "至少有一个标识未核实，请拆行检查。",
          match: null,
          candidates: all
        };
      return {
        row,
        input,
        kind: kind2,
        status: good.length ? "ambiguous" : "conflict",
        reason: good.length ? "交集仍有多个候选" : "同一行的标识指向不同结构，已暂停关联活性。",
        match: null,
        candidates: good.length ? good : all
      };
    }
    try {
      if (molblock && kind2 !== "mol") {
        const s = structure(await rdkit(), molblock);
        const r = await lookup2({ row, input, kind: kind2 });
        const m = find("key", s.key);
        if (r.match?.key === s.key) return { ...r, reason: "SDF 结构与标识符一致 · " + r.reason };
        if (!r.candidates.length && r.computed?.key === s.key) return r;
        const conflict = !!(r.computed || r.candidates.length) && !r.candidates.some((x2) => x2.key === s.key);
        return {
          row,
          input,
          kind: kind2,
          match: null,
          status: conflict ? "conflict" : "unmatched",
          reason: conflict ? "SDF 结构与附带标识冲突，已暂停关联活性。" : "SDF 结构和附带标识尚未同时核实。",
          blockOnline: true,
          candidates: unique([...m, ...r.candidates])
        };
      }
      q = parseQuery(input, kind2);
      let hits = find(q.kind, q.value);
      if (q.kind === "cas" && hits.some((m) => m.extraCas?.includes(q.value)))
        return {
          row,
          input,
          kind: q.kind,
          status: "ambiguous",
          match: null,
          candidates: hits,
          reason: "仅在补充来源找到关联 CAS，需核实形态和结构。"
        };
      let reason = kinds[q.kind] + "精确匹配";
      if (!hits.length && (["smiles", "mol", "inchi"].includes(q.kind) || kind2 === "auto" && q.kind === "name" && plausibleSMILES(q.value))) {
        if (q.kind === "name") q.kind = "smiles";
        if (q.kind === "smiles" && /\s/.test(q.value)) return fail3("SMILES 不能含尾随名称或空格。");
        const rd = await rdkit();
        let key2;
        if (q.kind === "inchi") {
          key2 = rd.get_inchikey_for_inchi(q.value);
          if (!keyRE.test(key2)) return fail3("InChI 无法转为完整 InChIKey。");
          computed = { key: key2 };
        } else {
          computed = structure(rd, molblock || q.value);
          key2 = computed.key;
        }
        hits = find("key", key2);
        reason = "由 " + kinds[q.kind] + " 生成的完整 InChIKey 一致";
      }
      if (!hits.length)
        return {
          row,
          input,
          kind: q.kind,
          match: null,
          candidates: [],
          status: "unmatched",
          computed,
          reason: computed ? "结构可解析，本地暂无对应条目。" : "本地索引没有匹配的条目。"
        };
      return matched(row, input, q.kind, hits, reason);
    } catch (e) {
      return fail3(e.message || "无法核对");
    }
  }
  async function resolve(rows) {
    if (!Array.isArray(rows) || !rows.length || rows.length > 1e4)
      throw Error("一次可核对 1 至 10,000 行。");
    const cache = /* @__PURE__ */ new Map(), out = [];
    for (const item of rows) {
      const k = JSON.stringify([item.input, item.kind, item.issue]);
      if (!item.molblock && cache.has(k)) out.push({ ...cache.get(k), row: item.row });
      else {
        const r = await lookup2(item);
        out.push(r);
        if (!item.molblock) cache.set(k, r);
      }
    }
    return out;
  }
  return { lookup: lookup2, find, resolve, suggest, related };
}
function matched(row, input, kind2, hits, reason) {
  const candidates = [...new Map(hits.map((m) => [idOf(m), m])).values()];
  const match = candidates.length === 1 ? candidates[0] : null;
  return {
    row,
    input,
    kind: kind2,
    match,
    candidates,
    status: !match ? "ambiguous" : match.parent && match.parent !== match.key ? "related" : "confirmed",
    reason: match ? reason : reason + "，有多个候选，请核实具体形态。"
  };
}
function selected(rows, db) {
  const keys = new Set(rows.map((r) => r.match?.chembl).filter(Boolean));
  return Object.fromEntries([...keys].filter((k) => chemRE.test(k) && db[k]).map((k) => [k, db[k]]));
}
function stats(rows) {
  const seen = /* @__PURE__ */ new Set(), counts = Object.fromEntries(statuses.map((k) => [k, 0]));
  let duplicates = 0;
  for (const r of rows) {
    counts[r.status]++;
    if (r.match) {
      const id3 = idOf(r.match);
      if (seen.has(id3)) duplicates++;
      seen.add(id3);
    }
  }
  return { ...counts, unique: seen.size, duplicates, total: rows.length };
}

// src/evidence.js
var chemURL = (type, id3) => "https://www.ebi.ac.uk/chembl/explore/" + type + "/" + encodeURIComponent(id3);
var refURL = (r) => r.pmid ? "https://pubmed.ncbi.nlm.nih.gov/" + encodeURIComponent(r.pmid) + "/" : r.doi ? "https://doi.org/" + encodeURIComponent(r.doi).replaceAll("%2F", "/") : r.doc ? chemURL("document", r.doc) : null;
var isSet = (x2) => x2 !== null && x2 !== void 0 && x2 !== "";
function measure(r, raw = false) {
  const [t, rel2, v, u, top, txt] = raw ? [r.rawType, r.rawRelation, r.rawValue, r.rawUnit, r.rawUpperValue, r.rawTextValue] : [r.standardType, r.relation, r.value, r.unit, r.upperValue, r.textValue];
  const val = isSet(v) ? String(v) + (isSet(top) ? " – " + top : "") : txt;
  return [t, isSet(val) ? rel2 : null, val, isSet(val) ? u : null].filter(isSet).join(" ") || "—";
}
function groups(rows, get) {
  const map = /* @__PURE__ */ new Map();
  for (const r of rows) {
    const k = get(r);
    if (!k) continue;
    if (!map.has(k)) map.set(k, []);
    map.get(k).push(r);
  }
  return [...map.entries()].sort((a, b) => b[1].length - a[1].length);
}
var targets = (rows) => groups(rows, (r) => r.targetId).map(([id3, rs]) => {
  const pick = (k) => rs.find((r) => isSet(r[k]))?.[k];
  return {
    id: id3,
    name: pick("target") || id3,
    gene: pick("gene"),
    type: pick("targetType"),
    organism: pick("organism"),
    uniprot: pick("uniprot"),
    count: rs.length,
    types: unique(rs.map((r) => r.standardType)),
    assays: unique(rs.map((r) => r.assay)).length,
    docs: unique(rs.map((r) => r.doc || r.pmid || r.doi)).length
  };
});
function evidenceStats(rows) {
  return {
    records: rows.length,
    targets: unique(rows.map((r) => r.targetId)).length,
    assays: unique(rows.map((r) => r.assay)).length,
    docs: unique(rows.map((r) => r.doc || r.pmid || r.doi)).length
  };
}
var pointValue = (r) => {
  if (r.relation !== "=" || !isSet(r.value) || isSet(r.upperValue) || r.duplicate || r.validity && r.validity !== "Manually validated")
    return null;
  const mult = (/* @__PURE__ */ new Map([
    ["pM", 1e-3],
    ["nM", 1],
    ["uM", 1e3],
    ["μM", 1e3],
    ["µM", 1e3],
    ["mM", 1e6],
    ["M", 1e9]
  ])).get(r.unit);
  const val = Number(r.value) * mult;
  return Number.isFinite(val) && val > 0 ? val : null;
};
function filterRows(rows, { targetId, organism, standardType, assayType, q, exact } = {}) {
  const search = String(q || "").trim().toLowerCase();
  return rows.filter(
    (r) => (!targetId || targetId === r.targetId) && (!organism || r.organism === organism) && (!standardType || standardType === r.standardType) && (!assayType || assayType === r.assayType) && (!exact || pointValue(r) !== null) && (!search || [
      r.target,
      r.gene,
      r.targetId,
      r.assay,
      r.pmid,
      r.doi,
      r.doc,
      r.id,
      r.standardType,
      r.description,
      r.uniprot,
      r.cell,
      r.comment,
      r.mutation
    ].join(" ").toLowerCase().includes(search))
  );
}
var sourceNames = [
  "PubChem · https://pubchem.ncbi.nlm.nih.gov/",
  "ChEBI 258 · https://www.ebi.ac.uk/chebi/",
  "UniChem · https://www.ebi.ac.uk/unichem/",
  "ChEMBL 37 · https://www.ebi.ac.uk/chembl/ · CC BY-SA 3.0",
  "PDB 结构 · https://www.rcsb.org/ · PDBe 接触链 https://www.ebi.ac.uk/pdbe/",
  "UniProt · https://www.uniprot.org/ · CC BY 4.0",
  "Wikidata 中文名 · https://www.wikidata.org/ · CC0",
  "RDKit.js 2026.09.3 · 本地结构与描述符"
];

// src/table.js
var import_saxes = __toESM(require_saxes(), 1);

// src/sdf.js
var priorities = [
  ["key", ["inchikey", "standardinchikey", "pubchemiupacinchikey", "pubcheminchikey"]],
  ["inchi", ["inchi", "standardinchi", "pubchemiupacinchi", "pubcheminchi"]],
  ["smiles", ["isomericsmiles", "pubchemisomericsmiles", "pubchemsmiles"]],
  ["cid", ["cid", "pubchemcid", "pubchemcompoundcid", "pubchemid"]],
  ["chembl", ["chembl", "chemblid", "moleculechemblid"]],
  ["chebi", ["chebi", "chebiid"]],
  ["cas", ["cas", "casrn", "casnumber", "casregistrynumber", "cas号"]]
];
var normalize = (s) => s.trim().toLowerCase().replace(/[\s_-]/g, "");
var maxMol = 18e4;
var fail = (message) => {
  throw new Error("ChemLens · " + message);
};
var sdfColumn = "结构或标识符";
function parseSdf(text4) {
  const rows = [];
  const normal = text4.replace(/\r\n?/g, "\n");
  let total = 0;
  const records = normal.split(/^\${4}[ \t]*(?:\n|$)/gm, 10002);
  if (records.length > 10001) fail("每次最多导入 10000 条 SDF 记录。");
  for (const record of records) {
    if (!record.trim()) continue;
    if (rows.length >= 1e4) fail("每次最多导入 10000 条 SDF 记录。");
    const row = rows.length + 1;
    if (record.length > 2 * 1024 * 1024) fail("第 " + row + " 条 SDF 记录过大，请先去除大段附加说明。");
    const end = /^M  END[ \t]*(?:\n|$)/m.exec(record);
    const molblock = end ? record.slice(0, end.index + end[0].length) : "";
    if (!molblock || molblock.length > maxMol || !/V(?:2|3)000[ \t]*$/m.test(molblock)) {
      rows.push({ row, input: "SDF #" + row, kind: "mol", issue: "structure" });
      continue;
    }
    const fields = /* @__PURE__ */ new Map();
    const sections = record.slice(molblock.length).split(/^>[ \t]*(?:\([^)\n]*\)[ \t]*)?<([^>\n]{1,160})>[^\n]*\n/gm);
    for (let i2 = 1; i2 + 1 < sections.length; i2 += 2) {
      const k = normalize(sections[i2]);
      const value = sections[i2 + 1].trim();
      if (!value) continue;
      if (!fields.has(k)) fields.set(k, /* @__PURE__ */ new Set());
      fields.get(k).add(value);
    }
    let input = "", kind2 = "", issue = "";
    for (const [type, keys] of priorities) {
      const values = /* @__PURE__ */ new Set();
      for (const key2 of keys) for (const value of fields.get(key2) || []) values.add(value);
      if (!values.size) continue;
      input = [...values][0];
      kind2 = type;
      if (values.size > 1 || /[\n\r]/.test(input)) issue = "structure";
      break;
    }
    if (!kind2) {
      kind2 = "mol";
      input = molblock.split("\n", 1)[0].trim() || "SDF #" + row;
    }
    total += input.length;
    if (input.length > 32767 || total > 4 * 1024 * 1024) fail("SDF 标识符过长，请检查数据字段。");
    rows.push({ row, input, kind: kind2, issue, ...!issue ? { molblock } : {} });
  }
  if (!rows.length) fail("没有可读取的 SDF 记录。");
  return rows;
}

// src/table.js
var MiB = 1024 * 1024;
var maxCell = 32767;
var maxColumns = 256;
var maxRows = 1e4;
var fail2 = (message) => {
  throw Error("ChemLens · " + message);
};
var key = (value) => String(value ?? "").normalize("NFKC").trim().toLowerCase().replace(/[\s._-]/g, "");
var kinds2 = new Map(
  Object.entries({
    auto: [
      "id",
      "input",
      "query",
      "identifier",
      "compound",
      "compounds",
      "molecule",
      "chemical",
      "drug",
      "compound identifier",
      "compound id",
      "chemical id",
      "输入",
      "原始输入",
      "待查化合物",
      "化合物",
      "化合物或编号",
      "化合物标识符",
      "化合物编号",
      "查询值",
      "编号",
      "标识符"
    ],
    name: [
      "name",
      "compound name",
      "molecule name",
      "chemical name",
      "alias",
      "drug name",
      "iupac name",
      "中文名",
      "中文名称",
      "化合物名",
      "化合物名称",
      "英文名",
      "英文名称",
      "名称",
      "标准名称",
      "药物名称",
      "别名",
      "化学名",
      "化学名称",
      "分子名",
      "分子名称"
    ],
    cid: ["cid", "pubchem", "pubchem id", "pubchem cid", "pubchem compound cid", "pubchem编号"],
    cas: [
      "cas",
      "cas no.",
      "cas rn",
      "cas registry number",
      "cas number",
      "cas号",
      "cas编号",
      "cas登录号",
      "cas#",
      "cas登记号"
    ],
    key: ["inchi key", "standard inchi key", "pubchem iupac inchi key"],
    inchi: ["inchi", "standard inchi", "pubchem iupac inchi"],
    smiles: [
      "smiles",
      "isomeric smiles",
      "canonical smiles",
      "pubchem smiles",
      "pubchem isomeric smiles",
      "异构smiles",
      "结构smiles"
    ],
    chembl: ["chembl", "chembl id", "chembl编号", "molecule chembl id", "chembl molecule id"],
    chebi: ["chebi", "chebi id", "chebi编号"]
  }).flatMap(([kind2, names2]) => names2.map((name2) => [key(name2), kind2]))
);
var columnKindFor = (name2) => kinds2.get(key(name2)) || "auto";
function issueOf(raw) {
  const text4 = String(raw ?? "").trim();
  if (!text4) return "empty";
  if (/^\d{2,7}-\d{2}-\d$/.test(text4)) return "";
  if (/^[=+@]|^-(?:[=+@-]|\d+\s*[+*/]|[a-z_]+\s*\()/i.test(text4)) return "formula";
  if (/^#(?:N\/A|REF!|DIV\/0!|NAME\?|VALUE!|NUM!|NULL!)$/i.test(text4) || /[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(text4))
    return "error";
  if (/^(?:\d{4}[-/.年]\d{1,2}[-/.月]\d{1,2}日?|\d{1,2}[-/.]\d{1,2}[-/.]\d{2,4})(?:[ t]\d{1,2}:\d{2}.*)?$/i.test(
    text4
  ))
    return "date";
  return "";
}
function parseDelimited(text4, separator, accept) {
  let cells = [], field2 = "", quoted = false, closed = false, row = 1;
  function finishCell() {
    if (cells.length === maxColumns || field2.length > maxCell)
      fail2("列数超过 256 或单元格超过 32767 个字符。");
    cells.push({ value: field2 });
    field2 = "";
    closed = false;
  }
  function finishRow() {
    finishCell();
    accept(row++, cells);
    cells = [];
  }
  for (let i2 = 0; i2 < text4.length; i2++) {
    const c = text4[i2];
    if (quoted) {
      if (c !== '"') field2 += c;
      else if (text4[i2 + 1] === '"') {
        field2 += '"';
        i2++;
      } else {
        quoted = false;
        closed = true;
      }
    } else if (c === separator) finishCell();
    else if (c === "\r" || c === "\n") {
      if (c === "\r" && text4[i2 + 1] === "\n") i2++;
      finishRow();
    } else if (closed || c === '"' && field2.length) fail2("第 " + row + " 行的双引号位置有误。");
    else if (c === '"') quoted = true;
    else field2 += c;
    if (field2.length > maxCell) fail2("单元格超过 32767 个字符。");
  }
  if (quoted) fail2("文本表格含未闭合的引号。");
  if (field2 || closed || cells.length) finishRow();
}
function utf8(bytes) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    fail2("无法解码，请另存为 UTF-8 或标准 XLSX。");
  }
}
function parseXml(bytes, open, close, chars) {
  if (!bytes) fail2("XLSX 缺少必要的工作簿或工作表。");
  const parser = new import_saxes.SaxesParser();
  let depth = 0;
  const local = (name2) => name2.slice(name2.indexOf(":") + 1);
  parser.on("doctype", () => fail2("XLSX 不允许 XML 文档类型声明。"));
  parser.on("error", () => fail2("XLSX 内部 XML 格式错误。"));
  parser.on("opentag", ({ name: name2, attributes }) => {
    if (++depth > 64) fail2("XLSX 内部 XML 嵌套过深。");
    open(local(name2), attributes);
  });
  parser.on("closetag", ({ name: name2 }) => {
    depth--;
    close?.(local(name2));
  });
  if (chars) {
    parser.on("text", chars);
    parser.on("cdata", chars);
  }
  parser.write(utf8(bytes)).close();
}
function workbookParts(buffer) {
  let total = 0, compressed = 0, count = 0;
  const seen = /* @__PURE__ */ new Set();
  try {
    const files = unzipSync(buffer, {
      filter({ name: name2, size, originalSize, compression }) {
        if (++count > 2048) fail2("XLSX 压缩包条目过多。");
        if (!/^xl\/(?:workbook\.xml|_rels\/workbook\.xml\.rels|styles\.xml|sharedStrings\.xml|worksheets\/[\w.-]+\.xml)$/.test(
          name2
        ))
          return false;
        if (!Number.isSafeInteger(originalSize) || originalSize < 0 || !Number.isSafeInteger(size) || size < 0 || ![0, 8].includes(compression))
          fail2("XLSX 内部文件大小或压缩方式异常。");
        total += originalSize;
        compressed += size;
        if (total > 48 * MiB || compressed > buffer.length || !compression && size !== originalSize || seen.has(name2))
          fail2("XLSX 内部文件超过 48 MiB、大小异常或有重名文件。");
        seen.add(name2);
        return true;
      }
    });
    if (Object.values(files).reduce((sum, x2) => sum + x2.length, 0) !== total)
      fail2("XLSX 实际解压大小不一致。");
    return files;
  } catch (e) {
    if (e.message.startsWith("ChemLens")) throw e;
    fail2("无法打开 XLSX，请使用未加密的有效 .xlsx 文件。");
  }
}
var unescapeCell = (s) => s.replace(/_x([\da-f]{4})_/gi, (_, n) => String.fromCharCode(parseInt(n, 16)));
function sharedStrings(bytes) {
  const strings = [];
  if (!bytes) return strings;
  let value = "", text4 = false, phonetic = false;
  parseXml(
    bytes,
    (name2) => {
      if (name2 === "si") value = "";
      if (name2 === "rPh") phonetic = true;
      if (name2 === "t" && !phonetic) text4 = true;
    },
    (name2) => {
      if (name2 === "si") {
        if (strings.length >= 5e5 || value.length > maxCell) fail2("XLSX 共享字符串超限。");
        strings.push(unescapeCell(value));
      }
      if (name2 === "rPh") phonetic = false;
      if (name2 === "t") text4 = false;
    },
    (s) => {
      if (text4) value += s;
    }
  );
  return strings;
}
function dateStyles(bytes) {
  const formats = /* @__PURE__ */ new Map(), date2 = [];
  if (!bytes) return date2;
  let cellXfs = false;
  parseXml(
    bytes,
    (name2, a) => {
      if (name2 === "numFmt") {
        if (a.formatCode?.length > 1024) fail2("XLSX 单元格格式过长。");
        const fmt = (a.formatCode || "").replace(/"[^"]*"|\\.|\[[^\]]*\]/g, "");
        formats.set(+a.numFmtId, /[ymdhs]/i.test(fmt) || /\[[hms]+\]/i.test(a.formatCode || ""));
      }
      if (name2 === "cellXfs") cellXfs = true;
      if (cellXfs && name2 === "xf") {
        const n = +a.numFmtId;
        date2.push(
          formats.get(n) ?? (n >= 14 && n <= 22 || n >= 27 && n <= 36 || n >= 45 && n <= 47 || n >= 50 && n <= 58)
        );
      }
    },
    (name2) => {
      if (name2 === "cellXfs") cellXfs = false;
    }
  );
  return date2;
}
function parseWorkbook(buffer, requested, accept, onSheets) {
  const parts = workbookParts(buffer);
  const sheets = [], paths = /* @__PURE__ */ new Map();
  parseXml(parts["xl/workbook.xml"], (name2, a) => {
    if (name2 === "sheet")
      sheets.push({
        name: a.name,
        hidden: ["hidden", "veryHidden"].includes(a.state),
        rel: a["r:id"] ?? a[Object.keys(a).find((k) => k.endsWith(":id"))]
      });
  });
  const visible = sheets.filter((s) => !s.hidden);
  if (!visible.length || visible.some((s) => !s.name || s.name.length > 31) || new Set(visible.map((s) => s.name.toLowerCase())).size !== visible.length)
    fail2("需要名称有效且唯一的可见工作表。");
  const sheet = requested ? visible.find((s) => s.name === requested) : visible[0];
  onSheets?.(
    visible.map((s) => s.name),
    sheets.length - visible.length,
    sheet?.name
  );
  if (!sheet) fail2("未找到所选工作表，请核对表名。");
  parseXml(parts["xl/_rels/workbook.xml.rels"], (name2, a) => {
    if (name2 === "Relationship" && a.TargetMode !== "External" && a.Target && a.Type?.endsWith("/worksheet")) {
      if (paths.has(a.Id)) fail2("工作表引用重复。");
      paths.set(a.Id, a.Target.startsWith("/") ? a.Target.slice(1) : "xl/" + a.Target.replace(/^\.\//, ""));
    }
  });
  if (!/^xl\/worksheets\/[\w.-]+\.xml$/.test(paths.get(sheet.rel))) fail2("所选页面不是可读取的工作表。");
  const strings = sharedStrings(parts["xl/sharedStrings.xml"]), dates = dateStyles(parts["xl/styles.xml"]);
  let n = 0, row, index, cell, accumulating, phonetic = false;
  parseXml(
    parts[paths.get(sheet.rel)],
    (name2, a) => {
      if (name2 === "row") {
        const next = a.r === void 0 ? n + 1 : +a.r;
        if (!Number.isInteger(next) || next <= n || row || next > 1048576) fail2("工作表行号重复或无效。");
        n = next;
        row = [];
      } else if (name2 === "c" && row) {
        index = row.length;
        if (a.r) {
          const ref = /^([A-Z]{1,3})(\d+)$/.exec(a.r);
          if (!ref || +ref[2] !== n) fail2("单元格地址无效。");
          index = 0;
          for (const c of ref[1]) index = index * 26 + c.charCodeAt(0) - 64;
          index--;
        }
        if (cell || index >= maxColumns || row[index]) fail2("工作表列数超过 256 或存在重复单元格。");
        cell = { type: a.t || "n", style: +a.s || 0, value: "" };
      } else if (cell) {
        if (name2 === "rPh") phonetic = true;
        if (name2 === "f") {
          cell.formula = "";
          accumulating = "formula";
        }
        if (name2 === "v" || name2 === "t" && !phonetic) accumulating = "value";
      }
    },
    (name2) => {
      if (name2 === "row" && row) {
        accept(n, row);
        row = null;
      }
      if (name2 === "rPh") phonetic = false;
      if (["t", "v", "f"].includes(name2)) accumulating = void 0;
      if (name2 !== "c" || !cell) return;
      let { value, type, style, formula } = cell, issue = "";
      if (formula !== void 0) {
        issue = "formula";
        value = "=" + formula;
      } else if (type === "s") {
        if (!/^\d+$/.test(value) || strings[+value] === void 0) fail2("共享字符串索引无效。");
        value = strings[+value];
      } else if (type === "inlineStr" || type === "str") value = unescapeCell(value);
      else if (!["n", "d"].includes(type)) issue = "error";
      else if (value && (type === "d" || dates[style])) issue = "date";
      else if (value && style !== 0 && dates[style] === void 0) issue = "error";
      if (value.length > maxCell) fail2("单元格超过 32767 个字符。");
      row[index] = { value, issue };
      cell = void 0;
    },
    (s) => {
      if (accumulating && cell) {
        cell[accumulating] += s;
        if (cell[accumulating].length > maxCell) fail2("单元格超过 32767 个字符。");
      }
    }
  );
  return sheet.name;
}
function parseTable(input, { format, sheet, idColumn, headerless = false } = {}, preview = false) {
  const bytes = input instanceof ArrayBuffer ? new Uint8Array(input) : input;
  if (!(bytes instanceof Uint8Array) || !bytes.length || bytes.length > 12 * MiB)
    fail2("请选择 12 MiB 以内的非空文件。");
  format = String(format || "").toLowerCase().replace(/^\./, "");
  if (!["xlsx", "csv", "tsv", "sdf"].includes(format)) fail2("请选择 CSV、TSV、XLSX 或 SDF 文件。");
  for (const opt of [sheet, idColumn])
    if (opt != null && typeof opt !== "string") fail2("工作表与列名须使用文本。");
  if (sheet && format !== "xlsx") fail2("仅 XLSX 可指定工作表。");
  if (headerless && !["csv", "tsv"].includes(format)) fail2("无表头模式仅限 CSV 和 TSV。");
  if (format === "sdf") {
    if (idColumn && idColumn !== sdfColumn) fail2("SDF 由结构或标识符自动识别。");
    const meta2 = {
      format,
      headers: [sdfColumn],
      sheet: "",
      visibleSheets: [],
      hiddenSheets: 0,
      idColumns: [{ header: sdfColumn, kind: "auto" }],
      canAutoSelect: true,
      columnCount: 1
    };
    const text4 = utf8(bytes);
    if (preview) return meta2;
    const rows2 = parseSdf(text4);
    for (const row of rows2) if (row.kind !== "mol") row.issue ||= issueOf(row.input);
    return { ...meta2, idColumn: sdfColumn, columnKind: "auto", rows: rows2 };
  }
  const start = headerless ? 1 : 2;
  const rows = [], stop = /* @__PURE__ */ Symbol("headers");
  const meta = { format, sheet: "", visibleSheets: [], hiddenSheets: 0 };
  let index, columnKind, total = 0;
  function accept(n, cells) {
    if (!meta.headers) {
      if (n !== 1 || cells.every((c) => !c?.value?.trim())) fail2("第一行需要表头或有效输入。");
      if (!headerless && cells.some((c) => c?.issue || issueOf(c?.value) === "formula" || c?.value?.length > 160))
        fail2("请使用 160 字符以内的纯文本表头。");
      const headers = Array.from(
        cells,
        (c, i2) => headerless ? "第 " + (i2 + 1) + " 列" : c?.value?.trim() || ""
      );
      const idColumns = headers.filter((h) => kinds2.has(key(h))).map((header) => ({ header, kind: columnKindFor(header) }));
      if (headerless && headers.length === 1) idColumns.push({ header: headers[0], kind: "auto" });
      Object.assign(meta, {
        headers,
        idColumns,
        canAutoSelect: idColumns.length === 1,
        columnCount: headers.length
      });
      if (preview) throw stop;
      const selected2 = idColumn?.trim() || (meta.canAutoSelect ? idColumns[0].header : "");
      if (!selected2 && idColumns.length > 1) fail2("识别到多个化合物列，请选择一列。");
      if (!selected2 || !headers.includes(selected2)) fail2("未找到化合物列，请指定有效表头或使用“化合物”列。");
      if (headers.indexOf(selected2) !== headers.lastIndexOf(selected2))
        fail2("所选列名重复，请修改表头后重试。");
      index = headers.indexOf(selected2);
      columnKind = columnKindFor(selected2);
      if (!headerless) return;
    }
    if (!cells.some((c) => c?.value || c?.issue)) return;
    if (n - start >= maxRows) fail2("每次最多处理 10000 行数据，请拆分表格。");
    if (cells.length > meta.headers.length && cells.slice(meta.headers.length).some((c) => c?.value || c?.issue))
      fail2("第 " + n + " 行多出非空列，请检查表头、分隔符及含逗号的名称是否已加双引号。");
    const cell = cells[index];
    const value = cell?.value || "";
    total += value.length;
    if (total > 4 * MiB) fail2("输入列的文本过长，请拆分表格。");
    while (rows.length < n - start)
      rows.push({ row: rows.length + start, input: "", issue: "empty", kind: columnKind });
    rows.push({ row: n, input: value, issue: cell?.issue || issueOf(value), kind: columnKind });
  }
  try {
    if (format === "xlsx")
      parseWorkbook(
        bytes,
        sheet,
        accept,
        (visibleSheets, hiddenSheets, name2) => Object.assign(meta, { sheet: name2, visibleSheets, hiddenSheets })
      );
    else parseDelimited(utf8(bytes), format === "csv" ? "," : "	", accept);
  } catch (e) {
    if (e !== stop) throw e;
  }
  if (!meta.headers || !preview && !rows.length) fail2("表格缺少表头或有效数据行。");
  if (preview) return meta;
  return { ...meta, idColumn: meta.headers[index], columnKind, rows };
}
var readTable = (bytes, options) => parseTable(bytes, options);
var inspectTable = (bytes, options) => parseTable(bytes, options, true);
var main = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
var rel = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
var mime = "application/vnd.openxmlformats-officedocument.spreadsheetml.";
var xml = (body) => strToU8('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>' + body);
var attr = (s) => s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
var relationships = (entries) => xml(
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + entries.map(
    ([kind2, target], i2) => '<Relationship Id="rId' + (i2 + 1) + '" Type="' + rel + "/" + kind2 + '" Target="' + attr(target) + '"' + (kind2 === "hyperlink" ? ' TargetMode="External"' : "") + "/>"
  ).join("") + "</Relationships>"
);
function column(index) {
  let text4 = "";
  for (let n = index + 1; n > 0; n = Math.floor((n - 1) / 26))
    text4 = String.fromCharCode(65 + (n - 1) % 26) + text4;
  return text4;
}
var fonts = [
  ["213F56"],
  ["FFFFFF", "<b/>"],
  ["096956", "<b/>"],
  ["905400", "<b/>"],
  ["A33443", "<b/>"],
  ["1152AA", "<u/>"],
  ["124864", "<b/>"],
  ["175D91", "<b/>"]
];
var fills = ["0F5075", "F1F8FC", "D8F4E9", "FFF0C9", "FFE4E7", "DBF1F5", "E3F0FF"];
var xfs = [
  [0, 0],
  [1, 2],
  [0, 3],
  [2, 4, 0, "center"],
  [3, 5, 0, "center"],
  [4, 6, 0, "center"],
  [0, 0, 49],
  [5, 0],
  [5, 3],
  [6, 7],
  [7, 8, 0, "center"],
  [6, 0, 10, "right"]
];
var styleXml = '<styleSheet xmlns="' + main + '"><fonts count="' + fonts.length + '">' + fonts.map(
  ([color, style = ""]) => "<font>" + style + '<sz val="11"/><color rgb="FF' + color + '"/><name val="Microsoft YaHei"/></font>'
).join("") + '</fonts><fills count="' + (fills.length + 2) + '"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill>' + fills.map(
  (c) => '<fill><patternFill patternType="solid"><fgColor rgb="FF' + c + '"/><bgColor indexed="64"/></patternFill></fill>'
).join("") + '</fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="' + xfs.length + '">' + xfs.map(
  ([font, fill, fmt = 0, align = "general"]) => '<xf numFmtId="' + fmt + '" fontId="' + font + '" fillId="' + fill + '" borderId="0" xfId="0" applyFill="1" applyNumberFormat="1" applyFont="1" applyAlignment="1"><alignment horizontal="' + align + '" vertical="center" wrapText="1"/></xf>'
).join("") + '</cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
var statusStyles = /* @__PURE__ */ new Map([
  ["已确认", 3],
  ["关联形式", 10],
  ["待确认", 4],
  ["未匹配", 4],
  ["需检查", 5],
  ["信息冲突", 5],
  ["部分返回", 4],
  ["未查询", 4],
  ["未映射", 4],
  ["映射冲突", 5],
  ["查询失败", 5]
]);
function safeText(text4) {
  return attr(
    text4.replace(/_x([\da-f]{4})_/gi, "_x005F_x$1_").replace(
      /[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,
      (c) => "_x" + c.charCodeAt(0).toString(16).padStart(4, "0") + "_"
    )
  ).replaceAll("\r", "&#13;");
}
var span = (text4) => text4.replace(/[^\x00-\x7f]/g, "xx").length;
var trusted = /^https:\/\/(?:www\.ebi\.ac\.uk|pubchem\.ncbi\.nlm\.nih\.gov|pubmed\.ncbi\.nlm\.nih\.gov|www\.uniprot\.org|www\.rcsb\.org|www\.wikidata\.org|doi\.org|creativecommons\.org)\/[^\\\s\x00-\x1f]*$/i;
function renderBars(bars = []) {
  return bars.map(([range, max2, color], i2) => {
    if (!/^[A-Z]+\d+(?::[A-Z]+\d+)?$/.test(range) || !Number.isFinite(max2) || max2 <= 0 || !/^[0-9A-F]{6}$/.test(color))
      fail2("数据条配置无效。");
    return '<conditionalFormatting sqref="' + range + '"><cfRule type="dataBar" priority="' + (i2 + 1) + '"><dataBar minLength="0" maxLength="100" showValue="1"><cfvo type="num" val="0"/><cfvo type="num" val="' + max2 + '"/><color rgb="FF' + color + '"/></dataBar></cfRule></conditionalFormatting>';
  }).join("");
}
function renderSheet(rows, options, relations, budget) {
  const count = rows[0]?.length;
  if (!count || count > maxColumns || rows.length > 1048576) fail2("工作表行列数无效。");
  if ((budget.cells += rows.length * count) > 62e4) fail2("导出明细过多，请分批处理。");
  const range = "A1:" + column(count - 1) + rows.length;
  const widths = rows[0].map((h, i2) => Math.min(90, Math.max(options.widths?.[i2] || 13, span(h) + 5)));
  if (!options.widths)
    for (const row of rows.slice(1, 150))
      row.forEach((v, i2) => widths[i2] = Math.max(widths[i2], Math.min(54, span(String(v ?? "")) + 4)));
  const letters = rows[0].map((_, i2) => column(i2));
  const statusCols = rows[0].map((h) => ["状态", "需复核项", "证据范围"].includes(h));
  const data = [], hyperlinks = [];
  for (const [r, row] of rows.entries()) {
    if (row.length > count) fail2("数据超过表头列数。");
    let line = "", height = r ? 23 : 32;
    for (let i2 = 0; i2 < count; i2++) {
      const value = row[i2] ?? "", s = String(value), address = letters[i2] + (r + 1);
      if (s.length > maxCell) fail2("第 " + (r + 1) + " 行的单元格超过 32767 个字符。");
      let style = r ? r % 2 ? 0 : 2 : 1;
      if (r && statusCols[i2] && s) style = statusStyles.get(s) ?? style;
      if (r && i2 === 0 && options.labelColumn) style = 9;
      if (r && options.percentCells?.includes(address)) style = 11;
      const dest = r && s && options.link?.(row, i2, r);
      if (dest && typeof dest === "string") {
        if (trusted.test(dest) && dest.length < 1900) {
          relations.push(["hyperlink", dest]);
          hyperlinks.push('<hyperlink ref="' + address + '" r:id="rId' + relations.length + '"/>');
          style = r % 2 ? 7 : 8;
        } else if (/^#\d\d [\u4e00-\u9fff]+$/.test(dest)) {
          hyperlinks.push(
            '<hyperlink ref="' + address + '" location="&apos;' + dest.slice(1) + '&apos;!A1"/>'
          );
          style = r % 2 ? 7 : 8;
        }
      }
      if (r) height = Math.max(height, Math.min(78, Math.ceil(span(s) / Math.max(6, widths[i2] - 2)) * 17 + 5));
      line += '<c r="' + address + '" s="' + style + '"';
      if (Number.isFinite(value)) line += "><v>" + value + "</v></c>";
      else if (!s) line += "/>";
      else line += ' t="inlineStr"><is><t xml:space="preserve">' + safeText(s) + "</t></is></c>";
    }
    if ((budget.chars += line.length) > 44 * MiB || hyperlinks.length > 64e3)
      fail2("表格输出体积超限，请分批处理。");
    data.push('<row r="' + (r + 1) + '" ht="' + height + '" customHeight="1">' + line + "</row>");
  }
  const freeze = Math.min(options.freeze || 0, count - 1);
  return xml(
    '<worksheet xmlns="' + main + '" xmlns:r="' + rel + '"><sheetPr><tabColor rgb="FF' + (options.color || "0D90A0") + '"/></sheetPr><dimension ref="' + range + '"/><sheetViews><sheetView showGridLines="0" workbookViewId="0"><pane ' + (freeze ? 'xSplit="' + freeze + '" ' : "") + 'ySplit="1" topLeftCell="' + column(freeze) + '2" activePane="' + (freeze ? "bottomRight" : "bottomLeft") + '" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="23"/><cols>' + widths.map(
      (w, i2) => '<col min="' + (i2 + 1) + '" max="' + (i2 + 1) + '" width="' + w + '" customWidth="1"' + (options.textColumns?.includes(i2) ? ' style="6"' : "") + "/>"
    ).join("") + "</cols><sheetData>" + data.join("") + "</sheetData>" + (options.filter === false ? "" : '<autoFilter ref="' + range + '"/>') + renderBars(options.bars) + (hyperlinks.length ? "<hyperlinks>" + hyperlinks.join("") + "</hyperlinks>" : "") + '<pageMargins left="0.35" right="0.35" top="0.55" bottom="0.55" header="0.25" footer="0.25"/><pageSetup orientation="landscape"/></worksheet>'
  );
}
function writeWorkbook(sheets) {
  if (!sheets.length) fail2("缺少输出工作表。");
  const files = {
    "_rels/.rels": relationships([["officeDocument", "xl/workbook.xml"]]),
    "xl/styles.xml": xml(styleXml)
  };
  const budget = { cells: 0, chars: 0 };
  const names2 = /* @__PURE__ */ new Set(), tags = [], links = [], types = [];
  for (const [index, { name: name2, rows }] of sheets.entries()) {
    if (!name2 || name2.length > 31 || /[:\\/?*[\]\x00-\x1f]|^'|'$/.test(name2) || names2.has(name2.toLowerCase()))
      fail2("工作表名称重复或无效。");
    names2.add(name2.toLowerCase());
    const id3 = index + 1, target = "worksheets/sheet" + id3 + ".xml";
    tags.push('<sheet name="' + attr(name2) + '" sheetId="' + id3 + '" r:id="rId' + id3 + '"/>');
    links.push(["worksheet", target]);
    types.push('<Override PartName="/xl/' + target + '" ContentType="' + mime + 'worksheet+xml"/>');
    const external = [];
    files["xl/" + target] = renderSheet(rows, sheets[index], external, budget);
    if (external.length) files["xl/worksheets/_rels/sheet" + id3 + ".xml.rels"] = relationships(external);
  }
  files["xl/workbook.xml"] = xml(
    '<workbook xmlns="' + main + '" xmlns:r="' + rel + '"><bookViews><workbookView/></bookViews><sheets>' + tags.join("") + "</sheets></workbook>"
  );
  files["xl/_rels/workbook.xml.rels"] = relationships([...links, ["styles", "styles.xml"]]);
  files["[Content_Types].xml"] = xml(
    '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="' + mime + 'sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="' + mime + 'styles+xml"/>' + types.join("") + "</Types>"
  );
  const packed = zipSync(files, { level: 4, mtime: new Date(2e3, 0, 1) });
  return typeof Buffer === "undefined" ? packed : Buffer.from(packed.buffer, packed.byteOffset, packed.byteLength);
}

// src/proteins.js
var proteinKinds = {
  structure: "结构接触",
  mechanism: "直接互作注释",
  affinity: "亲和力测量",
  inhibition: "抑制测量"
};
var rank = { structure: 0, mechanism: 1, affinity: 2, inhibition: 3 };
var pid = /^[1-9]\d{0,18}$/;
var accession = /^(?:[OPQ][0-9][A-Z0-9]{3}[0-9]|[A-NR-Z][0-9](?:[A-Z][A-Z0-9]{2}[0-9]){1,2})(?:-\d+)?$/;
var negative = /\b(?:inactive|inconclusive|inconclusive activity|not (?:active|determined|detected|tested|inhibitory)|no (?:activity|inhibition|binding|effect|interaction)|non[- ]?binder|negative|undetermined|inaccurate|interference|unreliable|invalid)\b/i;
function evidenceKind(r, cm) {
  if (!chemRE.test(cm) || r?.chembl !== cm || r.targetType !== "SINGLE PROTEIN" || !chemRE.test(r.targetId) || !accession.test(r.uniprot) || !r.target || r.componentAccessions?.length || r.duplicate || r.validity && r.validity !== "Manually validated" || r.variantAccession && r.variantAccession.split("-")[0] !== r.uniprot.split("-")[0])
    return null;
  if (r.mechanismId) return r.direct === true && pid.test(r.mechanismId) && r.mechanism ? "mechanism" : null;
  if (!pid.test(r.id) || !chemRE.test(r.assay) || r.confidence !== 9 || r.assayType !== "B" || pointValue(r) === null || negative.test([r.comment, r.textValue, r.rawTextValue].join(" ")) || r.mutation && /multiple|unspecified/i.test(r.mutation))
    return null;
  if (["Kd", "Ki"].includes(r.standardType)) return "affinity";
  if (r.standardType === "IC50") return "inhibition";
  return null;
}
var proteinText = (r) => r.pdb ? "PDB " + r.pdb + " · 链 " + r.chain : r.mechanism || measure(r);
var primarySource = (r) => {
  if (r.pmid && pid.test(r.pmid)) return { label: "PMID " + r.pmid, url: refURL({ pmid: r.pmid }) };
  if (r.doi && /^10\.\d{4,9}\/[^\s\\]+$/i.test(r.doi))
    return { label: "DOI " + r.doi, url: refURL({ doi: r.doi }) };
  if (chemRE.test(r.doc)) return { label: "文献 " + r.doc, url: chemURL("document", r.doc) };
  if (r.pdb) return { label: "PDB " + r.pdb, url: pdbURL(r.pdb) };
  if (r.mechanismId) return { label: "ChEMBL 机制 #" + r.mechanismId, url: mechanismURL(r.mechanismId) };
  return { label: "实验 " + r.assay, url: chemURL("assay", r.assay) };
};
var mechanismURL = (id3) => "https://www.ebi.ac.uk/chembl/api/data/mechanism/" + encodeURIComponent(id3) + ".json";
var proteinURL = (id3) => "https://www.uniprot.org/uniprotkb/" + encodeURIComponent(id3) + "/entry";
var pdbURL = (id3) => "https://www.rcsb.org/structure/" + encodeURIComponent(id3);
var evidenceId = (r) => r.pdb ? "p" + r.pdb + "-" + r.ligand + "-" + r.uniprot : r.mechanismId ? "m" + r.mechanismId : "a" + r.id;
var sourceTags = (r) => unique([r.pmid, ...r.pmids || []].filter((s) => pid.test(s)));
var proteinCitations = (r) => {
  const ids2 = sourceTags(r);
  return ids2.length ? ids2.map((x2) => "pmid:" + x2) : r.doi ? ["doi:" + r.doi.toLowerCase()] : r.doc ? [r.doc] : [];
};
function proteinRecords(cm, rows = [], extra = {}, key2) {
  const byId = /* @__PURE__ */ new Map();
  const attached = key2 && extra?.key && extra.key !== key2 ? {} : extra;
  const checked = (source) => source?.key && key2 && source.key !== key2 ? [] : source?.rows;
  for (const set of [rows, checked(attached?.binding), checked(attached?.mechanisms)]) {
    for (const r of set || []) {
      if (r?.chembl !== cm) continue;
      const k = evidenceId(r), previous = byId.get(k);
      if (previous && previous.targetId !== r.targetId) continue;
      if (previous && !evidenceKind(r, cm) && !r.targetType && !r.validity && !r.duplicate) continue;
      const same = previous && previous.doc === r.doc && previous.assay === r.assay && !(previous.pmid && r.pmid && previous.pmid !== r.pmid) && !(previous.doi && r.doi && previous.doi !== r.doi);
      const e = { ...r };
      if (same) {
        for (const k2 of ["pmid", "doi", "paper", "journal"]) if (!e[k2] && previous[k2]) e[k2] = previous[k2];
      }
      const kind2 = evidenceKind(e, cm);
      if (kind2) byId.set(k, { ...e, kind: kind2 });
      else byId.delete(k);
    }
  }
  for (const r of checked(attached?.structures) || []) {
    if (keyRE.test(key2) && r.key === key2 && accession.test(r.uniprot) && r.target && r.chain && /^[A-Z0-9]{3,5}$/.test(r.ligand) && /^[1-9][A-Z0-9]{3}$/.test(r.pdb))
      byId.set(evidenceId(r), { ...r, kind: "structure" });
  }
  return [...byId.values()].sort(
    (a, b) => rank[a.kind] - rank[b.kind] || (b.year || 0) - (a.year || 0) || evidenceId(a).localeCompare(evidenceId(b), "en")
  );
}
function groupProteins(records, { kind: kind2, q, organism } = {}) {
  const text4 = (q || "").trim().toLowerCase(), result = /* @__PURE__ */ new Map();
  for (const r of records) {
    if (kind2 && r.kind !== kind2 || organism && r.organism !== organism) continue;
    const key2 = [r.uniprot, r.organism || "", r.mutation || "", r.variantAccession || ""].join("|");
    if (!result.has(key2))
      result.set(key2, {
        key: key2,
        name: r.target,
        gene: r.gene,
        uniprot: r.uniprot,
        organism: r.organism,
        mutation: r.mutation,
        variant: r.variantAccession,
        rows: []
      });
    const item = result.get(key2);
    item.gene ||= r.gene;
    item.rows.push(r);
  }
  const matches = (r) => [
    r.gene,
    r.target,
    r.uniprot,
    r.targetId,
    r.organism,
    r.mutation,
    r.variantAccession,
    r.mechanism,
    r.assay,
    r.doc,
    r.id,
    r.doi,
    r.pdb,
    r.ligand,
    r.paper,
    r.journal,
    ...sourceTags(r)
  ].join(" ").toLowerCase().includes(text4);
  return [...result.values()].filter((g) => !text4 || g.rows.some(matches)).map(
    (g) => text4 ? { ...g, rows: g.rows.slice().sort((a, b) => Number(matches(b)) - Number(matches(a))) } : g
  ).map((g) => ({
    ...g,
    kinds: unique(g.rows.map((r) => r.kind)),
    citations: unique(g.rows.flatMap(proteinCitations))
  })).sort(
    (a, b) => rank[a.kinds[0]] - rank[b.kinds[0]] || b.citations.length - a.citations.length || b.rows.length - a.rows.length || (a.gene || a.name).localeCompare(b.gene || b.name, "en")
  );
}

// src/report.js
var labels = {
  confirmed: "已确认",
  related: "关联形式",
  ambiguous: "待确认",
  conflict: "信息冲突",
  unmatched: "未匹配",
  invalid: "需检查"
};
var suggestions = {
  formula: "请复制原始值并粘贴为纯文本。公式及缓存值均未作为编号。",
  date: "请回到原始文件检查日期自动转换，重新导入文本格式的编号。",
  error: "请核对错误值、控制字符或非文本单元格。",
  structure: "请核对 SDF 结构、属性冲突或重复字段。",
  empty: "请补充这一行的输入。",
  ambiguous: "请用完整结构标识符、盐型或权威编号区分候选。",
  conflict: "请核对名称、编号、立体化学和水合状态。",
  unmatched: "请检查拼写和数据库覆盖范围。未命中不表示该化合物不存在。",
  invalid: "请核对格式，每行只放一个标识符。",
  related: "请确认形态。母体与关联形式的活性记录按各自编号分开。"
};
var kindNames = {
  auto: "混合识别",
  name: "名称",
  key: "InChIKey",
  inchi: "InChI",
  smiles: "SMILES",
  mol: "SDF 结构",
  cas: "CAS",
  cid: "PubChem CID",
  chebi: "ChEBI",
  chembl: "ChEMBL"
};
var sheetNames = [
  "01 查询概览",
  "02 身份核对",
  "03 理化性质",
  "04 靶点汇总",
  "05 活性明细",
  "06 待复核项",
  "07 数据来源",
  "08 互作蛋白"
];
var idHead = [
  "原行号",
  "原始输入",
  "状态",
  "中文名",
  "英文名",
  "分子式",
  "CAS 号",
  "PubChem CID",
  "ChEMBL ID",
  "ChEBI ID",
  "形态",
  "匹配依据",
  "重复输入首行",
  "同一身份首行",
  "证据范围",
  "测量记录数",
  "完整 InChIKey",
  "SMILES",
  "InChI",
  "IUPAC 名称",
  "母体 InChIKey",
  "候选数",
  "输入类型",
  "身份来源"
];
var propertiesHead = [
  "首次原行号",
  "化合物",
  "分子式",
  "分子量 (g/mol)",
  "精确质量 (Da)",
  "LogP",
  "TPSA (Å²)",
  "氢键供体",
  "氢键受体",
  "可旋转键",
  "形式电荷",
  "形态",
  "完整 InChIKey",
  "PubChem CID",
  "ChEMBL ID",
  "性质来源"
];
var targetHead = [
  "ChEMBL ID",
  "化合物",
  "靶点",
  "基因符号",
  "靶点物种",
  "靶点类型",
  "靶点 ID",
  "UniProt",
  "突变",
  "实验类型",
  "细胞系",
  "标准指标",
  "实验物种",
  "变体编号",
  "测量记录数",
  "实验数",
  "文献记录数",
  "疑似重复数",
  "证据范围"
];
var activityHead = [
  "ChEMBL ID",
  "化合物",
  "测量 ID",
  "靶点",
  "靶点物种",
  "标准指标",
  "关系符",
  "标准值",
  "标准上限",
  "标准单位",
  "标准文本",
  "原始指标",
  "原始关系符",
  "原始值",
  "原始上限",
  "原始单位",
  "原始文本",
  "pChEMBL",
  "活性注释",
  "有效性注释",
  "疑似重复",
  "实验 ID",
  "实验类型",
  "实验描述",
  "实验物种",
  "细胞系",
  "作用方式",
  "突变",
  "靶点 ID",
  "靶点类型",
  "UniProt",
  "基因符号",
  "靶点映射置信分",
  "文献 ID",
  "PMID",
  "DOI",
  "年份",
  "数据库",
  "来源编号",
  "证据范围",
  "数据版本",
  "数据日期",
  "变体编号",
  "靶点组分编号"
];
var reviewHead = [
  "原行号",
  "原始输入",
  "需复核项",
  "原因",
  "复核建议",
  "候选序号",
  "候选中文名",
  "候选英文名",
  "形态",
  "分子式",
  "CAS 号",
  "PubChem CID",
  "ChEMBL ID",
  "完整 InChIKey",
  "候选来源"
];
var present = (v) => v !== "" && v != null;
var text2 = (v) => Array.isArray(v) ? v.join(" | ") : v ?? "";
var title = (c) => c.zh || c.name || c.key || c.chembl || c.cid || "";
var chembl = (id3) => /^CHEMBL[1-9]\d*$/.test(id3 || "");
var duplicate = (v) => [1, true, "1", "true", "Y"].includes(v);
var flag = (v) => !present(v) ? "" : duplicate(v) ? "是" : [0, false, "0", "false", "N"].includes(v) ? "否" : text2(v);
var id = (v) => present(v) ? String(v) : "";
var empty = () => /* @__PURE__ */ new Set();
var check = (n) => {
  if (n > 1e4) throw Error("ChemLens · 单次最多导出 10000 行输入，请分批处理。");
};
var getNumber = (v) => {
  if (typeof v !== "string" || !/^[-+]?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?$/i.test(v) || v.replace(/\D/g, "").length > 15)
    return v;
  const n = Number(v);
  return Number.isFinite(n) && (n !== 0 || !/[1-9]/.test(v.split(/[eE]/)[0])) ? n : v;
};
var makeUrl = (header, value) => {
  if (!present(value)) return "";
  const s = String(value);
  if (header === "PDB 结构" && /^[1-9][A-Z0-9]{3}$/.test(s)) return pdbURL(s);
  if (header === "机制 ID" && /^[1-9]\d{0,18}$/.test(s)) return mechanismURL(s);
  if (header === "配体" && /^[A-Z0-9]{3,5}$/.test(s)) return "https://www.rcsb.org/ligand/" + s;
  if (header === "PubChem CID" && /^\d+$/.test(s)) return "https://pubchem.ncbi.nlm.nih.gov/compound/" + s;
  if (header === "ChEBI ID" && /^CHEBI:\d+$/i.test(s)) return "https://www.ebi.ac.uk/chebi/" + s;
  if (header === "测量 ID" && /^\d+$/.test(s))
    return "https://www.ebi.ac.uk/chembl/api/data/activity.json?activity_id=" + s;
  const type = { "ChEMBL ID": "compound", "靶点 ID": "target", "文献 ID": "document", "实验 ID": "assay" }[header];
  if (type && chembl(s)) return "https://www.ebi.ac.uk/chembl/explore/" + type + "/" + s;
  if (header === "PMID" && /^[1-9]\d*$/.test(s)) return "https://pubmed.ncbi.nlm.nih.gov/" + s + "/";
  if (header === "DOI" && /^10\.\d{4,9}\/[^\s\\]+$/.test(s))
    return "https://doi.org/" + s.replace(/[#?]/g, encodeURIComponent);
  if (header === "UniProt" && /^[A-Z0-9]{6,10}(-\d+)?$/.test(s))
    return "https://www.uniprot.org/uniprotkb/" + s + "/entry";
  return "";
};
var linkFor = (head) => (row, i2) => makeUrl(head[i2], row[i2]);
var compoundKey = (c, row) => c.key ? "key:" + c.key : c.inchi ? "inchi:" + c.inchi : c.cid ? "cid:" + c.cid : c.chembl ? "chembl:" + c.chembl : c.chebi ? "chebi:" + c.chebi : "row:" + row;
var isMatched = (r) => ["confirmed", "related"].includes(r.status) && r.match && !r.issue;
function recordsFor(data, cid, conflict) {
  if (!cid) return { scope: "未映射", rows: [], note: "无确切 ChEMBL 分子编号。" };
  if (conflict)
    return { scope: "映射冲突", rows: [], note: "不同身份指向相同 ChEMBL 编号，请核对结构。未计入测量。" };
  if (!data || !Array.isArray(data.rows))
    return { scope: "未查询", rows: [], note: data?.note || "本次未提供该分子的活性数据。" };
  const rows = data.rows.filter((a) => a?.chembl === cid);
  const rejected = data.rows.length - rows.length;
  const partial = !!data.partial || rejected > 0 || Number(data.total) > rows.length;
  const scope = data.error ? "查询失败" : partial ? "部分返回" : rows.length ? "已返回" : data.total === 0 ? "未检出" : "待核实";
  const note = [
    data.note,
    data.metadataPartial && !data.note && "部分关联信息未取回。",
    rejected && "剔除 " + rejected + " 条缺少精确分子编号或编号不一致的测量。"
  ].filter(Boolean).join(" ");
  return { ...data, rows, scope, note };
}
var countOf = (e) => e.rows.length || (["未检出", "已返回"].includes(e.scope) ? 0 : "");
function auditData({ rows = [], activities = {} }) {
  check(rows.length);
  const audit = [idHead], checked = [], entities = /* @__PURE__ */ new Map(), seenInputs = /* @__PURE__ */ new Map(), owners = /* @__PURE__ */ new Map(), evidence = /* @__PURE__ */ new Map(), tally = {};
  let repeats = 0;
  for (const r of rows) {
    const c = isMatched(r) ? r.match : null;
    const original = r.kind === "mol" ? "" : String(r.input ?? "").trim();
    const inputFirst = original && seenInputs.get(original);
    if (original && !inputFirst) seenInputs.set(original, r.row);
    if (inputFirst) repeats++;
    const status = c ? r.status : ["invalid", "ambiguous", "conflict", "unmatched"].includes(r.status) ? r.status : "invalid";
    tally[status] = (tally[status] || 0) + 1;
    const unique3 = c && compoundKey(c, r.row);
    const same = c && entities.get(unique3)?.row;
    if (c && !same) entities.set(unique3, { row: r.row, c });
    const cid = c && chembl(c.chembl) ? c.chembl : "";
    if (cid) {
      if (!owners.has(cid)) owners.set(cid, /* @__PURE__ */ new Set());
      owners.get(cid).add(unique3);
    }
    checked.push({ r, c, status, cid, same, inputFirst });
  }
  for (const { r, c, status, cid, same, inputFirst } of checked) {
    if (cid && !evidence.has(cid))
      evidence.set(cid, {
        c,
        ...recordsFor(
          activities?.[cid],
          cid,
          owners.get(cid).size > 1 || !!(activities?.[cid]?.key && c.key && activities[cid].key !== c.key) || !!c.disputed
        )
      });
    const e = evidence.get(cid);
    audit.push([
      r.row,
      r.input,
      labels[status],
      c?.zh,
      c?.name,
      c?.formula,
      text2(c?.cas),
      id(c?.cid),
      c?.chembl,
      c?.chebi,
      c?.form,
      r.reason,
      inputFirst,
      same,
      e?.scope ?? (c ? "未映射" : ""),
      e ? countOf(e) : "",
      c?.key,
      c?.smiles,
      c?.inchi,
      c?.iupac,
      c?.parent,
      r.candidates?.length ?? (c ? 1 : 0),
      kindNames[r.kind] || r.kind,
      text2(c?.source)
    ]);
  }
  return { checked, audit, entities, evidence, tally, repeats };
}
function activityData(evidence) {
  const activities = [activityHead], targets2 = [targetHead], groups2 = /* @__PURE__ */ new Map();
  const knownTargets = empty(), knownDocs = empty(), assays = empty();
  let nPartial = 0;
  for (const [cid, e] of evidence) {
    if (e.scope === "部分返回") nPartial++;
    for (const a of e.rows) {
      if (activities.length > 12e3) throw Error("ChemLens · 活性记录超过 12000 条，请按分子分批导出。");
      const name2 = title(e.c);
      activities.push([
        cid,
        name2,
        id(a.id),
        a.target,
        a.organism,
        a.standardType,
        a.relation,
        getNumber(a.value),
        getNumber(a.upperValue),
        a.unit,
        a.textValue,
        a.rawType,
        a.rawRelation,
        a.rawValue,
        a.rawUpperValue,
        a.rawUnit,
        a.rawTextValue,
        getNumber(a.pchembl),
        a.comment,
        a.validity,
        flag(a.duplicate),
        a.assay,
        a.assayType,
        a.description,
        a.assayOrganism,
        a.cell,
        a.actionType,
        a.mutation,
        a.targetId,
        a.targetType,
        text2(a.uniprot),
        text2(a.gene),
        getNumber(a.confidence),
        a.doc,
        id(a.pmid),
        a.doi,
        a.year,
        text2(a.source),
        a.srcId,
        e.scope,
        e.version,
        e.date,
        a.variantAccession,
        text2(a.componentAccessions)
      ]);
      if (a.assay) assays.add(a.assay);
      const document = a.doc || a.pmid || a.doi;
      if (document) knownDocs.add(document);
      if (!a.targetId && !a.target) continue;
      const fields = [
        cid,
        name2,
        a.target,
        text2(a.gene),
        a.organism,
        a.targetType,
        a.targetId,
        text2(a.uniprot),
        a.mutation,
        a.assayType,
        a.cell,
        a.standardType,
        a.assayOrganism,
        a.variantAccession
      ];
      const k = JSON.stringify(fields);
      if (!groups2.has(k))
        groups2.set(k, { fields, n: 0, d: 0, assays: empty(), docs: empty(), scope: e.scope });
      const g = groups2.get(k);
      g.n++;
      if (duplicate(a.duplicate)) g.d++;
      if (a.assay) g.assays.add(a.assay);
      if (document) g.docs.add(document);
      if (a.targetId) knownTargets.add(a.targetId);
    }
  }
  for (const g of groups2.values()) targets2.push([...g.fields, g.n, g.assays.size, g.docs.size, g.d, g.scope]);
  return { activities, targets: targets2, nPartial, knownTargets, knownDocs, assays };
}
function reviewData(checked, evidence) {
  const review = [reviewHead];
  for (const { r, c, status, same, cid } of checked) {
    const base = [r.row, r.input];
    if (same)
      review.push([
        ...base,
        "身份重复",
        "首次出现于第 " + same + " 行",
        "原始输入逐行保留，同一分子编号的测量只列一次。"
      ]);
    if (evidence.get(cid)?.scope === "映射冲突")
      review.push([...base, "映射冲突", cid, "请核对被测化合物编号及完整 InChIKey。"]);
    if (status === "confirmed") continue;
    const lead = [...base, labels[status], r.reason, suggestions[r.issue] || suggestions[status]];
    const options = r.candidates?.length ? r.candidates : c ? [c] : [];
    if (!options.length) review.push(lead);
    for (const [i2, x2] of options.entries()) {
      if (review.length > 2e4) throw Error("ChemLens · 待复核候选较多，请分批导出。");
      review.push([
        ...lead,
        i2 + 1,
        x2.zh,
        x2.name,
        x2.form,
        x2.formula,
        text2(x2.cas),
        id(x2.cid),
        x2.chembl,
        x2.key,
        text2(x2.source)
      ]);
    }
  }
  return review;
}
function propertiesData(entities, checked) {
  const rows = [propertiesHead];
  const add = (row, c, name2) => rows.push([
    row,
    name2,
    c.formula,
    ...[c.mw, c.mass, c.logp, c.tpsa, c.hbd, c.hba, c.rot, c.charge].map(getNumber),
    c.form,
    c.key,
    id(c.cid),
    c.chembl,
    text2(c.source)
  ]);
  for (const { c, row } of entities.values()) add(row, c, title(c));
  for (const { r, c, status } of checked)
    if (status === "unmatched" && !c && r.computed) add(r.row, r.computed, "未匹配 · 本地结构计算");
  return rows;
}
function sourceData(meta, info, evidence) {
  const rows = [
    ["项目", "内容", "ChEMBL ID", "证据范围", "本次记录数", "来源总数", "版本", "数据日期", "备注"],
    [
      "软件",
      "ChemLens",
      "",
      "",
      "",
      "",
      meta.version || "0.2.0",
      meta.date,
      "数据日期、来源版本和收录范围可能因记录不同。"
    ],
    [
      "输入来源",
      info.file || "直接输入",
      "",
      "",
      "",
      "",
      "",
      "",
      "输入数据不回写。表格行号包含表头，SDF 行号指记录序号。"
    ],
    ["工作表", info.sheet],
    ["读取列", info.idColumn],
    [
      "匹配规则",
      "身份优先",
      "",
      "",
      "",
      "",
      "",
      "",
      "仅为已确认或已明确形态的化合物关联精确分子编号的测量。多候选、信息冲突、未命中及输入异常请查待复核项。"
    ],
    [
      "实验记录",
      "ChEMBL",
      "",
      "",
      "",
      "",
      "",
      "",
      "实验与靶点的映射置信分不等于作用强度。保留限定符及异常、疑似重复记录。原始值与标准值分列。"
    ],
    [
      "实验类型",
      "ChEMBL 分类",
      "",
      "",
      "",
      "",
      "",
      "",
      "B 结合，F 功能，A 吸收分布代谢排泄，T 毒性，P 理化，U 未分类。"
    ],
    [
      "基因与蛋白",
      "靶点注释",
      "",
      "",
      "",
      "",
      "",
      "",
      "靶点组分编号仅表示组成信息，不能据此推断化合物直接作用于各个组分。"
    ],
    [
      "靶点汇总",
      "仅作计数",
      "",
      "",
      "",
      "",
      "",
      "",
      "靶点汇总按受试化合物、靶点和实验上下文分组。实验数和文献记录数按非空编号分别去重。无靶点信息的测量仍保留在活性明细中。"
    ],
    [
      "空白字段",
      "无可用值",
      "",
      "",
      "",
      "",
      "",
      "",
      "未查询、未检出、未完成或未提供不代表无活性。定性判定仅适用于相应实验。"
    ],
    [
      "属性说明",
      "见性质来源",
      "",
      "",
      "",
      "",
      "",
      "",
      "不同来源的理化属性可能采用不同计算方式。结构计算结果不能代替实验测量。"
    ]
  ];
  for (const source of Array.isArray(meta.sources) ? meta.sources : [])
    rows.push(["数据与方法", text2(source)]);
  for (const [cid, e] of evidence) {
    rows.push(["活性数据", title(e.c), cid, e.scope, countOf(e), e.total, e.version, e.date, e.note]);
  }
  return rows;
}
var proteinHead = [
  "化合物",
  "ChEMBL ID",
  "InChIKey",
  "基因",
  "蛋白名称",
  "物种",
  "UniProt",
  "变体",
  "证据类型",
  "测量或结构",
  "来源",
  "PMID",
  "DOI",
  "文献 ID",
  "年份",
  "PDB 结构",
  "配体",
  "接触链",
  "靶点 ID",
  "实验 ID",
  "测量 ID",
  "机制 ID",
  "其他 PMID",
  "来源日期",
  "范围说明",
  "期刊",
  "文献标题"
];
function proteinSheet(entities, evidence, extra = {}) {
  const table = [proteinHead];
  for (const { c } of entities.values()) {
    if (!c.key || c.disputed) continue;
    const cm = c.chembl;
    const data = evidence.get(cm);
    if (data?.scope === "映射冲突" || data?.key && data.key !== c.key) continue;
    const ex = Object.hasOwn(extra, c.key) ? extra[c.key] : {};
    for (const r of proteinRecords(cm, data?.rows || [], ex, c.key)) {
      if (table.length > 2e4) throw Error("互作证据超过 20000 条，请分批导出。");
      const source = r.pdb ? ex.structures : r.mechanismId ? ex.mechanisms : ex.binding?.rows?.some((x2) => x2.id === r.id) ? ex.binding : data;
      table.push([
        title(c),
        cm,
        c.key,
        r.gene,
        r.target,
        r.organism,
        r.uniprot,
        r.mutation || r.variantAccession,
        proteinKinds[r.kind],
        proteinText(r),
        r.source,
        id(r.pmid),
        r.doi,
        r.doc,
        r.year,
        r.pdb,
        r.ligand,
        r.chain,
        r.targetId,
        r.assay,
        id(r.id),
        r.mechanismId,
        sourceTags(r).slice(1).join(", "),
        source?.date?.slice(0, 10),
        r.pdb ? "结构接触不等于生理作用" : r.kind === "inhibition" ? "抑制测量不能单独证明直接结合" : r.mechanismId ? "数据库直接互作注释" : "结合实验中的亲和力测量",
        r.journal,
        r.paper
      ]);
    }
  }
  return table;
}
function report(result, meta = {}, info = {}) {
  const { audit, checked, entities, evidence, tally, repeats } = auditData(result);
  const { activities, targets: targets2, nPartial, knownTargets, assays, knownDocs } = activityData(evidence);
  const properties = propertiesData(entities, checked);
  const review = reviewData(checked, evidence);
  const sources = sourceData(meta, info, evidence);
  const proteinRows = proteinSheet(entities, evidence, result.proteins);
  sources.push([
    "互作蛋白",
    "已加载证据",
    "",
    "按结构及测量去重",
    proteinRows.length - 1,
    "",
    "",
    "",
    "保留经完整 InChIKey 核实的 PDBe 接触链、ChEMBL 单蛋白直接互作注释及归属评分 9 的有效结合实验。文献和实验编号可点击。"
  ]);
  const n = checked.length;
  const matched2 = (tally.confirmed || 0) + (tally.related || 0);
  const overview = [
    ["ChemLens " + (meta.version || "0.2.0"), "本次结果", "如何阅读", "快速跳转"],
    ["输入总行数", n, "保留原始行号和中间空白行。蓝色下划线可跳转到对应工作表或原始记录。", sheetNames[1]],
    ["身份核对通过率", n ? matched2 / n : "", "已确认和关联形式行数占输入总行数的比例，保留重复输入。"],
    ["已确认", tally.confirmed || 0, "此行对应一个明确的化合物。"],
    ["关联形式", tally.related || 0, "已识别出具体形态。请核对与母体的差异。", sheetNames[5]],
    ["不同化合物", entities.size, "已确认与关联形式按完整结构标识或可用的数据库编号去重。", sheetNames[2]],
    ["同一身份重复行", matched2 - entities.size, "包括不同名称或编号指向同一化合物的后续行。"],
    ["重复输入行", repeats, "去掉首尾空白后相同的后续输入。纯结构记录的标题不参与计数。"],
    ["身份未确认", n - matched2, "以下四种状态都不自动带入活性。", sheetNames[5]],
    ["待确认", tally.ambiguous || 0, "有多个候选，需进一步区分。"],
    ["信息冲突", tally.conflict || 0, "标识间冲突，请核对原始资料。"],
    ["未匹配", tally.unmatched || 0, "本次未找到对应条目。"],
    ["需检查", tally.invalid || 0, "含公式、空白、格式异常等输入。"],
    ["靶点编号数", knownTargets.size, "非空的不同靶点编号，包含不同靶点类型。", sheetNames[3]],
    [
      "测量记录数",
      activities.length - 1,
      "按确切受试分子编号各列一次，保留疑似重复的来源记录。",
      sheetNames[4]
    ],
    ["实验编号数", assays.size, "按实验 ID 去重。测量条数不等于实验次数。"],
    [
      "文献记录数",
      knownDocs.size,
      "按 ChEMBL 文献 ID 去重，缺失时取 PMID 或 DOI。来源可能含数据库提交记录。"
    ],
    [
      "部分返回的分子数",
      nPartial,
      "以上统计限本次导出的记录。请留意缺失、未查询或截断的结果。",
      sheetNames[6]
    ],
    [
      "蛋白互作证据数",
      proteinRows.length - 1,
      "每条结构、机制或测量各列一行，可能包含同一蛋白的多条证据。覆盖范围限已加载记录。",
      sheetNames[7]
    ]
  ];
  return writeWorkbook([
    {
      name: sheetNames[0],
      rows: overview,
      widths: [28, 21, 73, 23],
      filter: false,
      percentCells: ["B3"],
      bars: n ? [
        ["B3", 1, "53C6B4"],
        ["B4:B5", n, "8CDCCB"],
        ["B6", n, "83C5E8"],
        ["B7:B8", n, "A2C8F2"],
        ["B9:B10", n, "F8CE7C"],
        ["B11", n, "FDA69B"],
        ["B12", n, "F8CE7C"],
        ["B13", n, "FDA69B"]
      ] : [],
      labelColumn: true,
      color: "115C86",
      link: (row, i2) => i2 === 3 ? "#" + row[i2] : ""
    },
    {
      name: sheetNames[1],
      rows: audit,
      freeze: 2,
      widths: [
        12,
        30,
        15,
        22,
        30,
        17,
        18,
        18,
        19,
        18,
        18,
        42,
        19,
        19,
        15,
        16,
        36,
        49,
        49,
        56,
        36,
        12,
        17,
        30
      ],
      link: linkFor(idHead)
    },
    {
      name: sheetNames[2],
      rows: properties,
      freeze: 2,
      widths: [15, 26, 19, 19, 19, 14, 16, 14, 14, 15, 14, 20, 36, 18, 20, 39],
      link: linkFor(propertiesHead)
    },
    {
      name: sheetNames[3],
      rows: targets2,
      bars: targets2.length > 1 ? [["O2:O" + targets2.length, Math.max(...targets2.slice(1).map((row) => row[14])), "8CDCCB"]] : [],
      freeze: 2,
      widths: [19, 22, 35, 17, 23, 24, 19, 19, 18, 16, 18, 17, 22, 18, 18, 13, 18, 18, 17],
      color: "137A96",
      link: linkFor(targetHead)
    },
    {
      name: sheetNames[4],
      rows: activities,
      freeze: 2,
      widths: [
        19,
        22,
        17,
        36,
        23,
        16,
        13,
        16,
        16,
        15,
        26,
        16,
        16,
        16,
        16,
        15,
        26,
        16,
        30,
        30,
        14,
        19,
        16,
        65,
        22,
        18,
        20,
        18,
        19,
        25,
        20,
        17,
        23,
        20,
        16,
        39,
        12,
        29,
        16,
        15,
        20,
        25,
        18,
        36
      ],
      color: "137A96",
      link: linkFor(activityHead)
    },
    {
      name: sheetNames[5],
      rows: review,
      freeze: 2,
      widths: [12, 29, 16, 38, 44, 16, 21, 30, 16, 18, 18, 18, 19, 36, 30],
      color: "D18C35",
      link: linkFor(reviewHead)
    },
    {
      name: sheetNames[6],
      rows: sources,
      freeze: 1,
      widths: [20, 40, 19, 15, 16, 14, 22, 30, 64],
      color: "526E86",
      labelColumn: true,
      link: (row, i2) => i2 === 1 && row[0] === "数据与方法" ? String(row[1]).match(/https:\/\/\S+/)?.[0] : makeUrl(sources[0][i2], row[i2])
    },
    {
      name: sheetNames[7],
      rows: proteinRows,
      freeze: 2,
      widths: [
        24,
        18,
        35,
        16,
        40,
        23,
        18,
        19,
        18,
        29,
        22,
        16,
        35,
        20,
        12,
        16,
        14,
        20,
        19,
        19,
        19,
        17,
        28,
        18,
        39,
        23,
        72
      ],
      color: "07867D",
      link: linkFor(proteinHead)
    }
  ]);
}
var csvField = (value) => {
  let s = String(value ?? "");
  if (typeof value === "string" && (/^[\s\x00-\x1f]*[=+@-]/.test(s.normalize("NFKC")) || /^[\t\r\n]/.test(s)))
    s = "'" + s;
  return '"' + s.replaceAll('"', '""') + '"';
};
function csv(result, meta = {}, info = {}) {
  const { audit } = auditData(result);
  let size = 0;
  const lines = audit.map((row) => {
    const line = row.map(csvField).join(",");
    if ((size += line.length) > 32 * 1024 * 1024) throw Error("ChemLens · CSV 数据较多，请拆分后导出。");
    return line;
  });
  return new TextEncoder().encode("\uFEFF" + lines.join("\r\n") + "\r\n");
}
function template() {
  return writeWorkbook([
    {
      name: "输入",
      rows: [["化合物或编号", "备注（不参与检索）"]],
      widths: [54, 42],
      textColumns: [0, 1],
      filter: false
    },
    {
      name: "填写说明",
      labelColumn: true,
      filter: false,
      widths: [24, 78],
      rows: [
        ["ChemLens 0.2.0", "填写说明"],
        ["第一步", "打开「输入」，从第 2 行开始填写。第一列输入化合物名称或标识符，每行一项。"],
        ["编号", "混合输入时建议保留 CID、CHEMBL 或 CHEBI 前缀。裸数字按 PubChem CID 识别。"],
        ["结构", "可填写完整 InChIKey、InChI 或 SMILES。输入 SMILES 时建议加上 SMILES: 前缀。"],
        ["格式", "输入列已设为文本，请粘贴为值。公式和日期单元格会被拦截。"],
        ["第二步", "将表格保存为 XLSX，在 ChemLens 中导入并核对工作表和列名。原始文件不会被改写。"],
        ["第三步", "查看身份核对和待复核项。需要活性记录时请检查对应分子的证据范围。"],
        ["试用", "切换到「示例」工作表可单独核对示例。"]
      ]
    },
    {
      name: "示例",
      widths: [40, 40],
      textColumns: [0, 1],
      rows: [
        ["化合物或编号", "备注（不参与检索）"],
        ["槲皮素", "中文名"],
        ["Quercetin", "英文名"],
        ["CID 5280343", "PubChem CID"],
        ["槲皮素二水合物", "核对具体形态"],
        ["未收录示例 X-001", "演示待复核输入"]
      ]
    }
  ]);
}

// src/service.js
var import_rdkit = __toESM(require_RDKit_minimal(), 1);
var unpack = (v) => gunzipSync(
  Uint8Array.fromBase64 ? Uint8Array.fromBase64(v) : Uint8Array.from(atob(v), (c) => c.charCodeAt(0))
);
function openDb(payload) {
  const { molecules, activities, proteins = {}, date: date2 } = JSON.parse(strFromU8(unpack(payload.data)));
  let ready;
  function rdkit() {
    return ready ??= WebAssembly.compile(unpack(payload.wasm)).then(
      (module) => (0, import_rdkit.default)({
        instantiateWasm(imports, accept) {
          accept(new WebAssembly.Instance(module, imports));
        },
        printErr: () => {
        }
      })
    ).catch(() => {
      throw Error("RDKit 模块加载失败，请在支持 WebAssembly 的新版浏览器打开。");
    });
  }
  const index = createIndex(molecules, rdkit);
  const meta = {
    version: "0.2.0",
    date: date2,
    sources: sourceNames,
    size: molecules.length,
    activitySize: Object.values(activities).reduce((sum, a) => sum + a.rows.length, 0),
    activityMolecules: Object.keys(activities).length,
    zhCount: molecules.filter((m) => m.zh).length
  };
  const resolve = async (rows) => ({ rows: await index.resolve(rows) });
  const makeReport = (rows, live2 = {}, info = {}, format = "xlsx", onlineProteins = {}) => {
    const byKey = {};
    for (const r of rows)
      if (r.match?.key) {
        const k = r.match.key;
        byKey[k] = { ...proteins[k], ...onlineProteins[k] };
      }
    const result = { rows, activities: selected(rows, { ...activities, ...live2 }), proteins: byKey };
    return (format === "csv" ? csv : report)(result, meta, info);
  };
  async function task(op, x2 = {}) {
    switch (op) {
      case "meta":
        return meta;
      case "suggest":
        return index.suggest(x2.q);
      case "lookup":
        return resolve(x2.rows);
      case "inspect":
        return inspectTable(x2.bytes, x2.options);
      case "batch": {
        const t = readTable(x2.bytes, x2.options);
        const { rows } = await resolve(t.rows);
        return { rows, info: { file: x2.file, sheet: t.sheet, idColumn: t.idColumn } };
      }
      case "detail": {
        const m = x2.m;
        let structureData, problem, blockEvidence = false;
        if (m.smiles) {
          try {
            structureData = structure(await rdkit(), m.smiles, true);
            if (m.key && m.key !== structureData.key) {
              blockEvidence = true;
              throw Error("渲染结构与数据库标识不一致，请核对来源。");
            }
          } catch (e) {
            problem = e.message || "无法绘制该结构。";
            structureData = null;
          }
        }
        const related = index.related(m);
        const a = activities[m.chembl];
        const activity = a?.key === m.key ? a : void 0;
        return {
          structureData,
          problem,
          blockEvidence,
          related,
          activity: blockEvidence ? void 0 : activity,
          proteins: blockEvidence ? void 0 : proteins[m.key]
        };
      }
      case "report":
        return makeReport(x2.rows, x2.live, x2.info, x2.format, x2.proteins);
      case "template":
        return template();
      default:
        throw Error("未知本地操作");
    }
  }
  return { index, meta, activities, proteins, task, makeReport, stats };
}

// src/literature.js
var field = (s, n) => typeof s === "string" ? s.replace(/<\/?(?:sub|sup|i|b|em|strong)>/gi, "").replace(/\s+/g, " ").trim().slice(0, n) : "";
function paperFrom(record) {
  const paper = field(record?.title, 450);
  if (!paper || /^(to be published|unpublished|not published)\.?$/i.test(paper)) return {};
  const journal = field(
    record?.journal_info?.ISO_abbreviation || record?.journal_info?.pdb_abbreviation || record?.journal,
    90
  );
  return { paper, ...journal ? { journal } : {} };
}
function primaryPaper(papers) {
  if (!Array.isArray(papers)) return void 0;
  return papers.length === 1 ? papers[0] : papers.find((c) => c.is_primary === true);
}

// src/activity.js
var API = "https://www.ebi.ac.uk/chembl/api/data/";
var ID = /^CHEMBL[1-9]\d{0,11}$/;
var FIELDS = {
  assay: "assay_chembl_id,confidence_score,assay_organism,assay_cell_type,assay_type",
  document: "document_chembl_id,pubmed_id,doi,year,title,journal",
  target: "target_chembl_id,target_type,target_components,pref_name,organism"
};
var names = { assay: "实验", document: "文献", target: "靶点" };
var str = (v) => typeof v === "string" || typeof v === "number" ? String(v).trim() : "";
var chemblId = (v) => ID.test(str(v)) ? str(v) : "";
var number = (v) => str(v) && Number.isFinite(Number(v)) ? Number(v) : null;
var identifier = (v) => /^[1-9]\d{0,18}$/.test(str(v)) ? str(v) : "";
var unique2 = (values) => [...new Set(values.filter(Boolean))];
function abortError() {
  return new DOMException("已取消 ChEMBL 查询", "AbortError");
}
function checkCancelled(signal) {
  if (signal?.aborted) throw abortError();
}
function requireId(value) {
  const id3 = chemblId(str(value).toUpperCase());
  if (!id3) throw new TypeError("需要已核对的 ChEMBL 分子编号，例如 CHEMBL50。");
  return id3;
}
function normalizeActivities(chembl2, activities, related = {}) {
  const id3 = requireId(chembl2);
  if (!Array.isArray(activities)) throw new Error("缺少 ChEMBL 测量列表。");
  const tables = {};
  for (const kind2 of Object.keys(FIELDS)) {
    tables[kind2] = /* @__PURE__ */ new Map();
    for (const item of related[kind2] || []) {
      const key2 = chemblId(item?.[kind2 + "_chembl_id"]);
      if (key2) tables[kind2].set(key2, item);
    }
  }
  const seen = /* @__PURE__ */ new Set();
  return activities.map((a) => {
    if (a?.molecule_chembl_id !== id3) throw new Error("ChEMBL 返回了与所选分子编号不一致的测量，已停止载入。");
    const aid = identifier(a.activity_id);
    if (!aid || seen.has(aid)) throw new Error("ChEMBL 测量编号缺失或重复，已停止载入。");
    seen.add(aid);
    const assay = chemblId(a.assay_chembl_id);
    const targetId = chemblId(a.target_chembl_id);
    const doc = chemblId(a.document_chembl_id);
    const s = tables.assay.get(assay);
    const t = tables.target.get(targetId);
    const d = tables.document.get(doc);
    const accessions = unique2(
      (Array.isArray(t?.target_components) ? t.target_components : []).filter((c) => c?.component_type === "PROTEIN").map((c) => str(c.accession)).filter((v) => /^[A-Z0-9]{6,10}(?:-\d+)?$/.test(v))
    );
    const single = t?.target_type === "SINGLE PROTEIN" && t?.target_components?.length === 1 && t.target_components[0]?.component_type === "PROTEIN";
    const synonyms = single && t.target_components[0].target_component_synonyms;
    const genes = unique2(
      (Array.isArray(synonyms) ? synonyms : []).filter((g) => g?.syn_type === "GENE_SYMBOL").map((g) => str(g.component_synonym))
    );
    const confidence = number(s?.confidence_score);
    const score = Number.isInteger(confidence) && confidence >= 0 && confidence <= 9 ? confidence : null;
    const row = {
      id: aid,
      chembl: id3,
      assay,
      assayType: str(a.assay_type) || str(s?.assay_type),
      description: str(a.assay_description),
      assayOrganism: str(s?.assay_organism),
      cell: str(s?.assay_cell_type),
      mutation: str(a.assay_variant_mutation),
      variantAccession: str(a.assay_variant_accession),
      actionType: str(a.action_type),
      confidence: score,
      targetId,
      target: str(a.target_pref_name) || str(t?.pref_name),
      organism: str(a.target_organism) || str(t?.organism),
      targetType: str(t?.target_type),
      // Linking an entire complex to one component would misattribute the result.
      uniprot: single && accessions.length === 1 ? accessions[0] : "",
      gene: genes.length === 1 ? genes[0] : "",
      standardType: str(a.standard_type),
      relation: str(a.standard_relation),
      value: str(a.standard_value),
      upperValue: str(a.standard_upper_value),
      textValue: str(a.standard_text_value),
      unit: str(a.standard_units),
      rawType: str(a.type),
      rawRelation: str(a.relation),
      rawValue: str(a.value),
      rawUpperValue: str(a.upper_value),
      rawTextValue: str(a.text_value),
      rawUnit: str(a.units),
      pchembl: str(a.pchembl_value),
      comment: str(a.activity_comment),
      validity: str(a.data_validity_comment),
      duplicate: a.potential_duplicate === true || str(a.potential_duplicate) === "1",
      doc,
      pmid: identifier(d?.pubmed_id),
      doi: /^10\.\d{4,9}\/\S+$/i.test(str(d?.doi)) ? str(d.doi) : "",
      year: number(a.document_year) ?? number(d?.year),
      ...paperFrom(d),
      srcId: str(a.src_id),
      source: "ChEMBL"
    };
    if (accessions.length && !row.uniprot) row.componentAccessions = accessions;
    return row;
  });
}
async function getJSON(url, context) {
  const deadline = Math.min(context.deadline, Date.now() + context.timeoutMs);
  try {
    return await requestJSON(url, context);
  } catch (error) {
    checkCancelled(context.signal);
    if (!error.retryable || deadline - Date.now() < 2500) throw error;
    await new Promise((resolve) => setTimeout(resolve, 350));
    checkCancelled(context.signal);
    return requestJSON(url, { ...context, deadline });
  }
}
async function requestJSON(url, context) {
  const { fetcher, signal, timeoutMs, deadline } = context;
  checkCancelled(signal);
  const ms = Math.min(timeoutMs, deadline - Date.now());
  if (ms <= 0) throw new Error("ChEMBL 查询已超时，请稍后重试。");
  const controller = new AbortController();
  let timer, onAbort;
  const stop = new Promise((_, reject) => {
    onAbort = () => {
      reject(abortError());
      controller.abort();
    };
    signal?.addEventListener("abort", onAbort, { once: true });
    timer = setTimeout(() => {
      reject(Object.assign(new Error("ChEMBL 查询已超时，请稍后重试。"), { code: "CHEMBL_TIMEOUT" }));
      controller.abort();
    }, ms);
  });
  async function fetchData() {
    let response;
    try {
      response = await fetcher(url, {
        credentials: "omit",
        redirect: "error",
        referrerPolicy: "no-referrer",
        headers: { Accept: "application/json" },
        signal: controller.signal
      });
    } catch {
      checkCancelled(signal);
      const error = new Error("无法连接 ChEMBL，请检查网络或稍后重试。");
      error.retryable = true;
      throw error;
    }
    if (!response?.ok) {
      if (response?.status === 429) throw new Error("ChEMBL 请求过于频繁，请稍后重试。");
      const error = new Error(
        "ChEMBL 请求失败（HTTP " + (number(response?.status) || "未知") + "），请稍后重试。"
      );
      error.retryable = [502, 503, 504].includes(response?.status);
      throw error;
    }
    if (Number(response.headers?.get?.("content-length")) > 12e6)
      throw new Error("ChEMBL 响应过大，请缩小单次查询范围。");
    try {
      return await response.json();
    } catch {
      throw new Error("未收到可读取的 ChEMBL 数据，请稍后重试。");
    }
  }
  try {
    return await Promise.race([fetchData(), stop]);
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", onAbort);
  }
}
function validPage(page, offset, expected) {
  const meta = page?.page_meta;
  return Array.isArray(page?.activities) && page.activities.length <= expected && Number.isSafeInteger(meta?.total_count) && meta.total_count >= 0 && meta.offset === offset && (!page.activities.length || offset + page.activities.length <= meta.total_count);
}
async function getRelated(activities, context) {
  const related = { assay: [], document: [], target: [] };
  const missing = /* @__PURE__ */ new Set();
  const queue = [];
  for (const kind2 of Object.keys(FIELDS)) {
    const key2 = kind2 + "_chembl_id";
    const all = unique2(activities.map((a) => chemblId(a[key2])));
    for (let i2 = 0; i2 < all.length; i2 += 80) {
      const ids2 = all.slice(i2, i2 + 80);
      queue.push({ kind: kind2, key: key2, ids: ids2 });
    }
  }
  async function worker() {
    while (queue.length) {
      checkCancelled(context.signal);
      const { kind: kind2, key: key2, ids: ids2 } = queue.shift();
      const url = API + kind2 + ".json?" + key2 + "__in=" + ids2.join(",") + "&limit=" + ids2.length + "&only=" + FIELDS[kind2];
      try {
        const data = (await getJSON(url, context))?.[kind2 + "s"];
        if (!Array.isArray(data)) throw new Error("缺少 ChEMBL 关联数据。");
        const expected = new Set(ids2);
        for (const item of data) {
          if (expected.delete(item?.[key2])) related[kind2].push(item);
        }
        if (expected.size) missing.add(kind2);
      } catch {
        checkCancelled(context.signal);
        missing.add(kind2);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(3, queue.length) }, worker));
  return {
    related,
    missing: Object.keys(FIELDS).filter((k) => missing.has(k)).map((k) => names[k])
  };
}
async function fetchActivities(chembl2, {
  signal,
  limit = 100,
  offset = 0,
  fetcher = globalThis.fetch,
  timeoutMs = 3e4,
  binding = false,
  defer = false
} = {}) {
  const id3 = requireId(chembl2);
  if (!Number.isInteger(limit) || limit < 1 || limit > 500)
    throw new RangeError("每次可查询 1–500 条 ChEMBL 测量。");
  if (!Number.isInteger(offset) || offset < 0 || offset > 1e7)
    throw new RangeError("ChEMBL 起始位置无效。");
  if (!Number.isInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 12e4)
    throw new RangeError("ChEMBL 超时时间无效。");
  if (typeof fetcher !== "function") throw new Error("当前环境不支持联网，请使用本地快照。");
  const context = { fetcher, signal, timeoutMs, deadline: Date.now() + 2 * timeoutMs + 5e3 };
  checkCancelled(signal);
  let total = null;
  const activities = [];
  const seen = /* @__PURE__ */ new Set();
  const notes = [];
  while (activities.length < limit) {
    const position = offset + activities.length;
    const size = Math.min(limit - activities.length, 100);
    const url = API + "activity.json?molecule_chembl_id=" + id3 + "&limit=" + size + "&offset=" + position + "&order_by=activity_id" + (binding ? "&assay_type=B&standard_type__in=Ki,Kd,IC50&standard_relation=%3D" : "");
    let page;
    try {
      page = await getJSON(url, context);
    } catch (error) {
      checkCancelled(signal);
      if (activities.length === 0) throw error;
      notes.push("后续页查询中断。" + error.message);
      break;
    }
    if (!validPage(page, position, size)) throw new Error("ChEMBL 分页信息异常，无法确认查询范围。");
    if (total != null && total !== page.page_meta.total_count)
      throw new Error("ChEMBL 记录数在查询时发生变化，请重新载入。");
    total = page.page_meta.total_count;
    if (!page.activities.length && position < total) throw new Error("ChEMBL 返回了缺失的分页，请重试。");
    for (const row of page.activities) {
      if (row?.molecule_chembl_id !== id3) throw new Error("ChEMBL 数据与所选分子编号不符，已停止载入。");
      const key2 = identifier(row.activity_id);
      if (!key2 || seen.has(key2)) throw new Error("ChEMBL 测量编号缺失或重复，已停止载入。");
      seen.add(key2);
      activities.push(row);
    }
    if (offset + activities.length >= total) break;
  }
  checkCancelled(signal);
  if (defer && activities.length) {
    const end = offset + activities.length;
    const preview = {
      rows: normalizeActivities(id3, activities),
      total,
      offset,
      nextOffset: end < total ? end : null,
      partial: offset > 0 || end < total,
      metadataPartial: true,
      date: (/* @__PURE__ */ new Date()).toISOString(),
      note: "已载入测量，部分靶点、实验或文献详情尚缺。"
    };
    return {
      preview,
      complete: (s) => complete({ ...context, signal: s, deadline: Date.now() + timeoutMs + 4500 })
    };
  }
  return complete(context);
  async function complete(current) {
    const { related, missing } = await getRelated(activities, current);
    checkCancelled(current.signal);
    const rows = normalizeActivities(id3, activities, related);
    const end = offset + rows.length;
    const partial = offset > 0 || end < total;
    if (partial && rows.length)
      notes.push("当前为第 " + (offset + 1) + "–" + end + " 条，共 " + total + " 条。");
    if (partial && !rows.length) notes.push("已到末页，共 " + total + " 条。");
    if (missing.length) notes.push("部分" + missing.join("、") + "详情暂未取回，保留测量编号和原始记录。");
    return {
      rows,
      total,
      partial,
      offset,
      nextOffset: end < total ? end : null,
      metadataPartial: missing.length > 0,
      date: (/* @__PURE__ */ new Date()).toISOString(),
      note: notes.join("")
    };
  }
}
async function fetchMechanisms(chembl2, { signal, fetcher = globalThis.fetch, timeoutMs = 26e3 } = {}) {
  const id3 = requireId(chembl2);
  const ctx = { signal, fetcher, timeoutMs, deadline: Date.now() + 2 * timeoutMs + 3e3 };
  const url = API + "mechanism.json?molecule_chembl_id=" + id3 + "&limit=100";
  let result;
  try {
    result = await getJSON(url, ctx);
  } catch (error) {
    checkCancelled(signal);
    if (error.code !== "CHEMBL_TIMEOUT") throw error;
    result = await requestJSON(url, { ...ctx, timeoutMs: Math.min(timeoutMs, 18e3) });
  }
  if (!Array.isArray(result?.mechanisms) || result.mechanisms.length > 100 || result.mechanisms.some((m) => m?.molecule_chembl_id !== id3))
    throw Error("ChEMBL 机制记录与受试分子不匹配。");
  const candidates = result.mechanisms.filter(
    (m) => Number(m.direct_interaction) === 1 && identifier(m.mec_id) && chemblId(m.target_chembl_id) && str(m.mechanism_of_action)
  );
  const { related, missing } = await getRelated(
    candidates.map((m) => ({ target_chembl_id: m.target_chembl_id })),
    ctx
  );
  const rows = [];
  for (const m of candidates) {
    const t = related.target.find((t2) => t2.target_chembl_id === m.target_chembl_id);
    if (t?.target_type !== "SINGLE PROTEIN" || t.target_components?.length !== 1) continue;
    const p = t.target_components[0];
    if (p?.component_type !== "PROTEIN" || !str(p.accession)) continue;
    const genes = unique2(
      (p.target_component_synonyms || []).filter((s) => s.syn_type === "GENE_SYMBOL").map((s) => str(s.component_synonym))
    );
    const pmids = unique2(
      (m.mechanism_refs || []).filter((x2) => /^pubmed$/i.test(x2.ref_type)).map((x2) => identifier(x2.ref_id))
    );
    rows.push({
      chembl: id3,
      mechanismId: identifier(m.mec_id),
      direct: true,
      mechanism: str(m.mechanism_of_action),
      actionType: str(m.action_type),
      source: "ChEMBL · 作用机制",
      variantAccession: str(m.variant_sequence?.accession),
      mutation: str(m.variant_sequence?.mutation),
      targetId: t.target_chembl_id,
      targetType: t.target_type,
      target: str(t.pref_name),
      gene: genes.length === 1 ? genes[0] : "",
      uniprot: str(p.accession),
      organism: str(t.organism),
      pmids,
      pmid: pmids[0] || ""
    });
  }
  const partial = missing.length > 0 || result.page_meta?.total_count > result.mechanisms.length;
  return {
    rows,
    partial,
    metadataPartial: missing.length > 0,
    date: (/* @__PURE__ */ new Date()).toISOString(),
    note: partial ? "部分作用机制或关联蛋白详情未取回。" : ""
  };
}

// data/zh-crossrefs.json
var zh_crossrefs_default = {
  verified: "2026-12-30",
  rows: [
    {
      zh: "奥美拉唑",
      wd: "Q422210",
      cid: 4594,
      key: "SUBDBMMJDZJVOS-UHFFFAOYSA-N",
      cas: "73590-58-6",
      chembl: "CHEMBL1503"
    },
    {
      zh: "氟西汀",
      wd: "Q422244",
      cid: 3386,
      key: "RTHCYVBBDHJXIQ-UHFFFAOYSA-N",
      cas: "54910-89-3",
      chembl: "CHEMBL41",
      chebi: "CHEBI:86990"
    },
    {
      zh: "罗红霉素",
      wd: "Q424037",
      cid: 6915744,
      key: "RXZBMPWDPOLZGW-XMRMVWPWSA-N",
      cas: "80214-83-1",
      chembl: "CHEMBL1214185"
    },
    {
      zh: "克拉霉素",
      wd: "Q118551",
      cid: 84029,
      key: "AGOYDEPGAOXOCK-KCBOHYOISA-N",
      cas: "81103-11-9",
      chembl: "CHEMBL1741"
    },
    {
      zh: "雷贝拉唑",
      wd: "Q3515",
      cid: 5029,
      key: "YREYEVIYCVEVJK-UHFFFAOYSA-N",
      cas: "117976-89-3",
      chembl: "CHEMBL1219"
    },
    {
      zh: "泮托拉唑",
      wd: "Q286846",
      cid: 4679,
      key: "IQPSEEYGBUAQFF-UHFFFAOYSA-N",
      cas: "102625-70-7",
      chembl: "CHEMBL1502"
    },
    {
      zh: "普伐他汀",
      wd: "Q1240093",
      cid: 54687,
      key: "TUZYXOIXSAXUGO-PZAWKZKUSA-N",
      cas: "81093-37-0",
      chembl: "CHEMBL1144"
    },
    {
      zh: "地氯雷他定",
      wd: "Q418060",
      cid: 124087,
      key: "JAUOIFJMECXRGI-UHFFFAOYSA-N",
      cas: "100643-71-8",
      chembl: "CHEMBL1172"
    },
    {
      zh: "缬沙坦",
      wd: "Q155472",
      cid: 60846,
      key: "ACWBQPMHZXGDFX-QFIPXVFZSA-N",
      cas: "137862-53-4",
      chembl: "CHEMBL1069"
    },
    {
      zh: "美洛昔康",
      wd: "Q414028",
      cid: 54677470,
      key: "ZRVUJXDFFKFLMG-UHFFFAOYSA-N",
      cas: "71125-38-7",
      chembl: "CHEMBL599"
    },
    {
      zh: "美托洛尔",
      wd: "Q409468",
      cid: 4171,
      key: "IUBSYMUCCVWXPE-UHFFFAOYSA-N",
      cas: "51384-51-1",
      chembl: "CHEMBL13"
    },
    {
      zh: "西酞普兰",
      wd: "Q409672",
      cid: 2771,
      key: "WSEQXVZVJXJVFP-UHFFFAOYSA-N",
      cas: "59729-33-8",
      chembl: "CHEMBL549"
    },
    {
      zh: "艾司西酞普兰",
      wd: "Q423757",
      cid: 146570,
      key: "WSEQXVZVJXJVFP-FQEVSTJZSA-N",
      cas: "128196-01-0",
      chembl: "CHEMBL1508"
    },
    {
      zh: "文拉法辛",
      wd: "Q898407",
      cid: 5656,
      key: "PNVNVHUZROJLTJ-UHFFFAOYSA-N",
      cas: "93413-69-5",
      chembl: "CHEMBL637"
    },
    {
      zh: "度洛西汀",
      wd: "Q411932",
      cid: 60835,
      key: "ZEUITGRIYCTCEM-KRWDZBQOSA-N",
      cas: "116539-59-4",
      chembl: "CHEMBL1175"
    },
    {
      zh: "氯氮平",
      wd: "Q221361",
      cid: 135398737,
      key: "QZUDBNBUXVUHMW-UHFFFAOYSA-N",
      cas: "5786-21-0",
      chembl: "CHEMBL42"
    },
    {
      zh: "利培酮",
      wd: "Q412443",
      cid: 5073,
      key: "RAPZEAPATHNIPO-UHFFFAOYSA-N",
      cas: "106266-06-2",
      chembl: "CHEMBL85"
    },
    {
      zh: "奥氮平",
      wd: "Q201872",
      cid: 135398745,
      key: "KVWDHTXUZHCGIO-UHFFFAOYSA-N",
      cas: "132539-06-1",
      chembl: "CHEMBL715"
    },
    {
      zh: "非布司他",
      wd: "Q417296",
      cid: 134018,
      key: "BQSJTQLCZDPROO-UHFFFAOYSA-N",
      cas: "144060-53-7",
      chembl: "CHEMBL1164729"
    },
    {
      zh: "雷帕霉素",
      wd: "Q32089",
      cid: 5284616,
      key: "QFJCIRLUMZQUOT-HPLJOQBZSA-N",
      cas: "53123-88-9",
      chembl: "CHEMBL413",
      chebi: "CHEBI:9168"
    },
    {
      zh: "环孢素",
      wd: "Q367700",
      cid: 5284373,
      key: "PMATZTZNYRCHOR-CGLBZJNRSA-N",
      chembl: "CHEMBL160"
    },
    {
      zh: "丹参酮IIA",
      wd: "Q27187517",
      cid: 164676,
      key: "HYXITZLLTYIPOF-UHFFFAOYSA-N",
      cas: "568-72-9",
      chembl: "CHEMBL187266",
      chebi: "CHEBI:108595"
    },
    {
      zh: "左旋肉碱",
      wd: "Q243309",
      cid: 288,
      key: "PHIQHXFUZVPYII-UHFFFAOYSA-N",
      cas: "406-76-8",
      chembl: "CHEMBL172513"
    },
    {
      zh: "熊去氧胆酸",
      wd: "Q241374",
      cid: 31401,
      key: "RUDATBOHQWOJDD-UZVSRGJWSA-N",
      cas: "128-13-2",
      chembl: "CHEMBL1551"
    },
    {
      zh: "辅酶Q10",
      wd: "Q321285",
      cid: 5281915,
      key: "ACTIUHUUMQJHFO-UPTCCGCDSA-N",
      cas: "303-98-0",
      chembl: "CHEMBL454801"
    }
  ]
};

// src/identifiers.js
var reviewed = [
  {
    names: ["红霉素", "红霉素A", "红霉素 A", "紅黴素", "紅黴素A", "紅黴素 A"],
    wd: "Q213511",
    zh: "红霉素",
    cid: 12560,
    key: "ULGZDMOVFRHVEP-RWJQBGPGSA-N",
    chebi: "CHEBI:42355",
    chembl: "CHEMBL532",
    cas: "114-07-8",
    reviewedCas: true
  }
];
var wd = "https://www.wikidata.org/w/api.php?format=json&";
var canonical = (s) => String(s || "").normalize("NFKC").trim().toLowerCase().replace(/\s+/g, " ");
var claims = (item, prop, valid) => unique(
  (item.claims?.[prop] || []).filter((c) => c.rank !== "deprecated" && c.mainsnak?.snaktype === "value").map((c) => c.mainsnak.datavalue?.value).filter((v) => typeof v === "string" && valid(v))
);
var cidRE = /^[1-9]\d{0,10}$/;
async function chineseHints(name2, get, { fresh = false } = {}) {
  const label = canonical(name2);
  const known = reviewed.find((x2) => x2.names.some((n) => canonical(n) === label));
  if (known) return [known];
  if (!new RegExp("\\p{Script=Han}", "u").test(label) || label.length > 90) return [];
  if (!fresh) {
    const verified = zh_crossrefs_default.rows.find((x2) => canonical(x2.zh) === label);
    if (verified) return [verified];
  }
  const reply = await get(
    wd + "action=wbsearchentities&language=zh&uselang=zh&limit=8&search=" + encodeURIComponent(name2)
  );
  if (!Array.isArray(reply?.search)) throw Error("中文名称服务暂不可用。");
  const items = unique(
    reply.search.filter((r) => /^Q[1-9]\d*$/.test(r.id) && [r.match?.text, r.label].some((s) => canonical(s) === label)).map((r) => r.id)
  ).slice(0, 8);
  if (!items.length) return [];
  const details = await get(
    wd + "action=wbgetentities&props=claims%7Clabels%7Caliases&languages=zh%7Czh-hans%7Czh-hant%7Czh-cn%7Czh-tw%7Czh-hk%7Czh-sg&ids=" + items.join("%7C")
  );
  if (!details?.entities) throw Error("未收到可核实的中文名称记录。");
  const hints = [];
  for (const id3 of items) {
    const x2 = details.entities[id3];
    if (!x2 || x2.id !== id3) continue;
    const names2 = [...Object.values(x2.labels || {}), ...Object.values(x2.aliases || {}).flat()];
    const matched2 = reply.search.find((r) => r.id === id3)?.match;
    if (!names2.some((n) => canonical(n.value) === label) && !(matched2?.language?.startsWith("zh") && canonical(matched2.text) === label))
      continue;
    const keys = claims(x2, "P235", (v) => keyRE.test(v));
    const cids = claims(x2, "P662", (v) => cidRE.test(v));
    if (keys.length !== 1 || !cids.length || cids.length > 8) continue;
    const cas = claims(x2, "P231", validCas);
    for (const cid of cids)
      hints.push({ wd: id3, zh: name2, cid: +cid, key: keys[0], cas: cas.length === 1 ? cas[0] : void 0 });
  }
  return hints;
}
async function readChebi(id3, get) {
  if (!/^CHEBI:[1-9]\d{0,10}$/.test(id3)) throw Error("请检查 ChEBI 编号。");
  const x2 = await get("https://www.ebi.ac.uk/chebi/backend/api/public/compound/" + id3.slice(6) + "/");
  if (!x2) return null;
  const s = x2.default_structure, p = x2.chemical_data;
  if (x2.chebi_accession !== id3 || !keyRE.test(s?.standard_inchi_key) || s.is_r_group)
    throw Error("ChEBI 未提供与编号一致的唯一结构。");
  return {
    chebi: id3,
    key: s.standard_inchi_key,
    name: x2.ascii_name || x2.name,
    smiles: s.smiles,
    inchi: s.standard_inchi,
    formula: p?.formula,
    mw: p?.mass || void 0,
    mass: p?.monoisotopic_mass || void 0,
    source: "ChEBI · " + (/* @__PURE__ */ new Date()).toISOString().slice(0, 10),
    live: true
  };
}
function queryFor(row) {
  if (!row || row.issue || row.status === "conflict" || row.status === "ambiguous" || row.status === "invalid" || row.match?.disputed || row.blockOnline)
    return null;
  if (row.match?.refresh && row.kind === "name" && row.match.zh === row.input)
    return { input: row.input, kind: "name" };
  const key2 = row.match?.key || row.computed?.key;
  if (keyRE.test(key2)) return { input: key2, kind: "key" };
  if (row.match && chemRE.test(row.match.chembl)) return { input: row.match.chembl, kind: "chembl" };
  if (row.status !== "unmatched" || row.candidates?.length || !["name", "key", "cas", "cid", "chembl", "chebi"].includes(row.kind))
    return null;
  const v = row.input?.trim();
  if (!v || v.length > 240 || /[\u0000-\u001f]|\s+\|\s+/.test(v) || /^(?:[a-z][a-z\d+.-]*:\/\/|file:|[A-Za-z]:[\\/]|[\\/]|\.{1,2}[\\/]|~[\\/])/i.test(v))
    return null;
  return { input: v, kind: row.kind };
}

// src/online.js
var endpoint = "/api/chemlens/v1/query";
var pc = "https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/";
var ebi = "https://www.ebi.ac.uk/";
var props = "Title,SMILES,InChIKey,InChI,IUPACName,MolecularFormula,MolecularWeight,ExactMass,Charge,XLogP,TPSA,HBondDonorCount,HBondAcceptorCount,RotatableBondCount";
var last = /* @__PURE__ */ new Map();
async function request(url, signal, body) {
  signal?.throwIfAborted();
  const deadline = AbortSignal.timeout(19500);
  const limited = signal ? AbortSignal.any([signal, deadline]) : deadline;
  try {
    return await readJSON(url, limited, body);
  } catch (error) {
    limited.throwIfAborted();
    if (error.name !== "TypeError" && ![408, 502, 503, 504].includes(error.status)) throw error;
    await new Promise((resolve) => setTimeout(resolve, 450));
    limited.throwIfAborted();
    return readJSON(url, limited, body);
  }
}
async function readJSON(url, signal, body) {
  const host = new URL(url).hostname;
  const now = Date.now(), due = Math.max(now, (last.get(host) || 0) + (host.startsWith("pubchem") ? 275 : 200));
  if (due - now > 8e3) throw Error("查询较多，请稍后重试。");
  last.set(host, due);
  if (due > now) await new Promise((ok) => setTimeout(ok, due - now));
  signal.throwIfAborted();
  const r = await fetch(url, {
    method: body ? "POST" : "GET",
    headers: {
      Accept: "application/json",
      "User-Agent": "ChemLens/0.2.0 (https://github.com/gugewang76-ops/dsh-chemlens)",
      ...body ? { "Content-Type": "application/json" } : {}
    },
    body: body ? JSON.stringify(body) : void 0,
    signal,
    redirect: "error",
    credentials: "omit",
    referrerPolicy: "no-referrer"
  });
  if (!r.ok || r.status === 204) {
    await r.body?.cancel();
    if (r.status === 404 || r.status === 204) return null;
    throw Object.assign(Error("数据库暂不可用（HTTP " + r.status + "）。"), { status: r.status });
  }
  if (Number(r.headers.get("Content-Length")) > 35e5) {
    await r.body?.cancel();
    throw Error("响应过大，请改用具体编号。");
  }
  const reader = r.body.getReader(), dec = new TextDecoder();
  let s = "", n = 0;
  for (; ; ) {
    const { done, value } = await reader.read();
    if (done) break;
    if ((n += value.length) > 35e5) {
      await reader.cancel();
      throw Error("响应过大，请改用具体编号。");
    }
    s += dec.decode(value, { stream: true });
  }
  return JSON.parse(s + dec.decode());
}
var clean = (s) => typeof s === "string" ? s.slice(0, 4096).trim() : void 0;
var num = (v) => v !== "" && v != null && Number.isFinite(+v) ? +v : void 0;
var date = () => (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
function fromPc(p) {
  return {
    cid: p.CID,
    key: clean(p.InChIKey),
    name: clean(p.Title),
    smiles: clean(p.SMILES),
    inchi: clean(p.InChI),
    iupac: clean(p.IUPACName),
    formula: clean(p.MolecularFormula),
    mw: num(p.MolecularWeight),
    mass: num(p.ExactMass),
    charge: num(p.Charge),
    logp: num(p.XLogP),
    tpsa: num(p.TPSA),
    hbd: num(p.HBondDonorCount),
    hba: num(p.HBondAcceptorCount),
    rot: num(p.RotatableBondCount),
    source: "PubChem · " + date(),
    live: true
  };
}
async function cheml(id3, get) {
  const m = await get(ebi + "chembl/api/data/molecule/" + id3 + ".json");
  if (!m) return null;
  const st = m.molecule_structures || {}, p = m.molecule_properties || {};
  if (!chemRE.test(m.molecule_chembl_id) || !keyRE.test(st.standard_inchi_key) || ![m.molecule_chembl_id, st.standard_inchi_key].includes(id3))
    throw Error("ChEMBL 未提供可核对的精确结构。");
  return {
    name: clean(m.pref_name),
    chembl: m.molecule_chembl_id,
    smiles: clean(st.canonical_smiles),
    key: st.standard_inchi_key,
    inchi: clean(st.standard_inchi),
    mw: num(p.full_mwt),
    formula: clean(p.full_molformula),
    aliases: (m.molecule_synonyms || []).map((x2) => clean(x2.molecule_synonym)).filter(Boolean).slice(0, 20),
    source: "ChEMBL · " + date(),
    live: true
  };
}
async function crossref(key2, get) {
  if (!keyRE.test(key2)) throw Error("需要完整的 InChIKey。");
  const res = await get(ebi + "unichem/api/v1/compounds", { type: "inchikey", compound: key2 });
  if (res === null) return {};
  if (!Array.isArray(res.compounds)) throw Error("UniChem 格式变化。");
  const refs = res.compounds.filter(
    (c) => (c.standardInchiKey || c.inchikey || c.standard_inchi_key || c.inchiKey) === key2
  );
  if (res.compounds.length && !refs.length) throw Error("UniChem 未返回一致的 InChIKey。");
  const ids2 = (k) => unique(
    refs.flatMap((c) => c.sources || []).filter((s) => s.shortName === k).map((s) => String(s.compoundId))
  );
  const cm = ids2("chembl").filter((x2) => chemRE.test(x2)), cb = ids2("chebi").filter((x2) => /^CHEBI:\d+$/.test(x2)), cid = ids2("pubchem").filter((x2) => /^\d+$/.test(x2));
  return {
    chembl: cm.length === 1 ? cm[0] : void 0,
    chebi: cb.length === 1 ? cb[0] : void 0,
    cid: cid.length === 1 ? +cid[0] : void 0,
    multiple: cm.length > 1,
    ligands: unique([...ids2("rcsb_pdb"), ...ids2("pdbe")]).filter((k) => /^[0-9A-Z]{3,5}$/.test(k)).slice(0, 6)
  };
}
async function onlineIdentity({ input, kind: kind2 = "auto" }, signal, fetchJson = request) {
  if (typeof input !== "string" || input.length > 240 || /\s+\|\s+/.test(input))
    throw Error("联网一次仅核对一个名称、CAS 或公开编号。");
  const q = parseQuery(input, kind2);
  if (!["cid", "cas", "chembl", "chebi", "name", "key"].includes(q.kind) || q.value === "." || q.value === "..")
    throw Error("请先在本地解析，再用完整 InChIKey 联网核对。");
  const get = (url, body) => {
    signal?.throwIfAborted();
    return fetchJson(url, signal, body);
  };
  const bounded = (ms) => {
    const timeout = AbortSignal.timeout(ms);
    const stop = signal ? AbortSignal.any([signal, timeout]) : timeout;
    return (url, body) => {
      stop.throwIfAborted();
      return fetchJson(url, stop, body);
    };
  };
  const missing = {
    row: 1,
    input,
    kind: q.kind,
    status: "unmatched",
    match: null,
    candidates: [],
    reason: "此查询未返回精确匹配的公开结构。"
  };
  let hits = [], seed, hints = [], nameError, pcError, warning = [], ids2 = [];
  if (q.kind === "name") {
    try {
      hints = await chineseHints(q.value, bounded(12e3));
    } catch (e) {
      signal?.throwIfAborted();
      nameError = e;
    }
  }
  if (q.kind === "chebi") {
    seed = await readChebi(q.value, get);
    if (!seed) return missing;
  }
  if (q.kind === "chembl") {
    seed = await cheml(q.value, get);
    if (!seed) return missing;
  }
  const key2 = seed?.key || (q.kind === "key" ? q.value : null);
  try {
    if (hints.length) ids2 = unique(hints.map((h) => h.cid));
    else if (q.kind === "cid") ids2 = [Number(q.value)];
    else {
      const result = await get(
        pc + (key2 ? "inchikey/" + key2 : "name/" + encodeURIComponent(q.value)) + "/cids/JSON"
      );
      if (result && !Array.isArray(result.IdentifierList?.CID)) throw Error("PubChem 编号响应格式异常。");
      ids2 = unique(result?.IdentifierList?.CID || []).filter((x2) => Number.isSafeInteger(x2) && x2 > 0);
    }
    if (ids2.length) {
      const properties = await get(pc + "cid/" + ids2.slice(0, 10).join(",") + "/property/" + props + "/JSON");
      if (properties !== null && !Array.isArray(properties?.PropertyTable?.Properties))
        throw Error("PubChem 缺少属性记录。");
      hits = (properties?.PropertyTable?.Properties || []).filter(
        (p) => ids2.includes(p.CID) && keyRE.test(p.InChIKey) && (!key2 || p.InChIKey === key2) && (!hints.length || hints.some((h) => h.cid === p.CID && h.key === p.InChIKey))
      ).map(fromPc);
      if (hints.length && !hits.length && properties?.PropertyTable?.Properties?.length)
        return { ...missing, status: "conflict", reason: "中文名对应的结构与 PubChem 不一致，已暂停关联。" };
    }
  } catch (e) {
    signal?.throwIfAborted();
    if (!seed && !key2 && !(hints.length === 1 && hints[0].chebi)) throw e;
    pcError = e;
    warning.push("PubChem 补查未完成");
  }
  if (!hits.length && hints.length === 1 && hints[0].chebi) {
    const backup = await readChebi(hints[0].chebi, get);
    if (backup?.key === hints[0].key) hits = [backup];
  }
  for (const m2 of hits) {
    const h = hints.find((t) => t.key === m2.key && (!m2.cid || t.cid === m2.cid));
    if (!h) continue;
    m2.zh = h.zh;
    m2.wd = h.wd;
    m2.source += " / Wikidata " + h.wd;
    if (h.chembl) m2.chembl = h.chembl;
    if (h.chebi) m2.chebi = h.chebi;
    if (h.cas && h.reviewedCas) m2.cas = h.cas;
  }
  if (seed)
    hits = hits.length ? hits.map((m2) => ({
      ...m2,
      ...seed.chembl ? { chembl: seed.chembl } : { chebi: seed.chebi },
      name: m2.name || seed.name,
      source: m2.source + (seed.chembl ? " / ChEMBL" : " / ChEBI")
    })) : [seed];
  if (!hits.length && key2 && !seed) {
    const backup = await cheml(key2, get);
    if (backup) hits = [backup];
  }
  if (!hits.length && nameError)
    throw Error("中文名称服务暂不可用，PubChem 也未能核实。可以稍后重试或输入英文名、CID。");
  if (!hits.length && pcError) throw pcError;
  if (!hits.length) return missing;
  const exactAlias = hints.length && ids2.length <= 10 && unique(hints.map((h) => h.key)).length === 1 && hits.length === 1;
  if (ids2.length > 1 && !exactAlias || hits.length > 1)
    return {
      ...missing,
      candidates: hits,
      status: "ambiguous",
      reason: "PubChem 返回 " + ids2.length + " 个编号，列出前 10 个可核实结构，请选择具体条目。"
    };
  const m = hits[0];
  await Promise.all([
    (async () => {
      try {
        const x2 = await crossref(m.key, bounded(m.chembl ? 6500 : 9500));
        if (x2.multiple || m.chembl && x2.chembl && m.chembl !== x2.chembl) {
          warning.push("ChEMBL 映射存在歧义，已停用活性关联");
          delete m.chembl;
          m.disputed = true;
        } else if (x2.chembl) m.chembl = x2.chembl;
        if (x2.chebi && !m.chebi) m.chebi = x2.chebi;
        if (x2.ligands?.length) m.ligands = x2.ligands;
        if (x2.chembl || x2.chebi) m.source += " / UniChem";
      } catch {
        warning.push("UniChem 映射暂不可用");
      }
      if (!m.chembl && !m.disputed) {
        try {
          const t = await cheml(m.key, bounded(19500));
          if (t) {
            m.chembl = t.chembl;
            m.source += " / ChEMBL";
          }
        } catch {
          warning.push("ChEMBL 补查未完成");
        }
      }
    })(),
    (async () => {
      if (!m.cid) return;
      try {
        const s = await bounded(7500)(pc + "cid/" + m.cid + "/synonyms/JSON");
        const aliases = (s?.InformationList?.Information?.find((x2) => x2.CID === m.cid)?.Synonym || []).map(clean).filter(Boolean);
        const cas = unique(aliases.filter(validCas));
        m.aliases = aliases.slice(0, 16);
        const same = hints.find((h) => h.key === m.key && h.cid === m.cid);
        if (!m.cas && same?.cas && cas.includes(same.cas)) m.cas = same.cas;
        if (cas.length === 1 && !m.cas) m.cas = cas[0];
        if (cas.length > 1 && !m.cas) warning.push("同义名列表含多个 CAS，未选定");
      } catch {
        warning.push("别名补查未完成");
      }
    })()
  ]);
  signal?.throwIfAborted();
  const reason = ["联网核对 · " + m.source, ...warning].join("。");
  if (q.kind === "cas" && m.cas !== q.value)
    return {
      ...missing,
      status: "ambiguous",
      reason: reason + "。未核实唯一 CAS，请复核来源。",
      candidates: hits
    };
  return matched(1, input, q.kind, hits, reason);
}
function reconcile(local, remote) {
  const m = remote.match;
  if (local?.match && m && (local.match.key !== m.key || m.chembl && local.match.chembl && local.match.chembl !== m.chembl || m.cid && local.match.cid && String(m.cid) !== String(local.match.cid))) {
    return {
      ...remote,
      status: "conflict",
      row: local.row,
      input: local.input,
      match: null,
      candidates: [local.match, m],
      reason: "本地与联网标识不一致，请核对后再查询活性。"
    };
  }
  if (!local) return remote;
  const found = { ...remote, input: local.input, row: local.row, kind: local.kind };
  if (!m && local.computed) found.computed = local.computed;
  if (!local.match || !m) return found;
  const combined = {
    ...local.match,
    ...Object.fromEntries(Object.entries(m).filter(([k, v]) => v != null && v !== "" && k !== "aliases")),
    aliases: unique([...local.match.aliases || [], ...m.aliases || []]),
    source: m.source + " + 本地索引"
  };
  if (m.disputed) delete combined.chembl;
  return matched(local.row, local.input, local.kind, [combined], remote.reason);
}

// src/structures.js
var ebi2 = "https://www.ebi.ac.uk/pdbe/";
var code = /^[0-9A-Z]{3,5}$/;
var entry = /^[1-9][a-z0-9]{3}$/i;
var accession2 = /^[A-Z0-9]{6,10}(?:-\d+)?$/;
var text3 = (v) => typeof v === "string" ? v.trim().slice(0, 220) : "";
var group = (ids2, limit) => Array.from({ length: Math.ceil(ids2.length / limit) }, (_, i2) => ids2.slice(i2 * limit, (i2 + 1) * limit));
async function componentIds(key2, get) {
  const query = {
    query: {
      type: "terminal",
      service: "text_chem",
      parameters: { attribute: "rcsb_chem_comp_descriptor.InChIKey", operator: "exact_match", value: key2 }
    },
    return_type: "mol_definition"
  };
  try {
    const response = await get(
      "https://search.rcsb.org/rcsbsearch/v2/query?json=" + encodeURIComponent(JSON.stringify(query))
    );
    if (!response) return { ids: [] };
    if (response.result_type !== "mol_definition" || !Array.isArray(response.result_set))
      throw Error("PDB 配体检索返回格式异常。");
    return {
      ids: unique(response.result_set.map((x2) => x2.identifier).filter((s) => code.test(s))),
      total: response.total_count
    };
  } catch (err2) {
    const fallback = await crossref(key2, get);
    if (!fallback.ligands?.length) throw err2;
    return { ids: fallback.ligands, fromUniChem: true };
  }
}
async function fetchStructures(key2, { signal, fetcher = request } = {}) {
  if (!keyRE.test(key2)) throw Error("PDB 结构检索需要完整 InChIKey。");
  const get = (url, body) => {
    signal?.throwIfAborted();
    return fetcher(url, signal, body);
  };
  const { ids: ids2, total, fromUniChem } = await componentIds(key2, get);
  const map = /* @__PURE__ */ new Map(), notes = /* @__PURE__ */ new Set();
  if (fromUniChem) notes.add("配体编号来自 UniChem");
  if (ids2.length > 4 || total > ids2.length) notes.add("仅核对前 4 种配体编号");
  let successes = 0;
  for (const ligand of ids2.slice(0, 4)) {
    try {
      const summary = await get(ebi2 + "api/pdb/compound/summary/" + ligand);
      if (!summary?.[ligand]?.some((x2) => x2.inchi_key === key2 && x2.release_status === "REL" && !x2.superseded_by)) {
        notes.add("已跳过未能核对完整结构的配体");
        continue;
      }
      const result = await get(ebi2 + "graph-api/compound/uniprot/" + ligand);
      if (result && !Array.isArray(result[ligand])) throw Error("PDBe 未返回接触链列表。");
      successes++;
      for (const p of result?.[ligand] || []) {
        if (!accession2.test(p.uniprot_id) || !text3(p.name)) continue;
        for (const c of p.interacting_chains || []) {
          const chain = text3(c.auth_asym_id) || text3(c.struct_asym_id);
          if (!entry.test(c.pdb_id) || !chain) continue;
          const pdb = c.pdb_id.toUpperCase(), id3 = p.uniprot_id + "|" + pdb + "|" + ligand;
          if (!map.has(id3))
            map.set(id3, {
              key: key2,
              pdb,
              ligand,
              uniprot: p.uniprot_id,
              target: text3(p.name),
              organism: text3(p.organism?.scientific_name),
              chains: [],
              source: "PDBe · PDB"
            });
          map.get(id3).chains.push(chain);
        }
      }
    } catch (e) {
      signal?.throwIfAborted();
      notes.add("部分结构来源暂不可用");
    }
  }
  if (ids2.length && !successes) throw Error("未能核实 PDB 配体与接触蛋白，已保留其他证据。");
  const all = [...map.values()].map(({ chains, ...r }) => ({ ...r, chain: unique(chains).sort().join(", ") })).sort(
    (a, b) => Number(b.organism === "Homo sapiens") - Number(a.organism === "Homo sapiens") || a.pdb.localeCompare(b.pdb, "en")
  );
  const rows = all.slice(0, 120);
  if (all.length > rows.length) notes.add("列出前 120 条结构证据，人源优先");
  const pdbs = unique(rows.map((r) => r.pdb.toLowerCase())), proteins = unique(rows.map((r) => r.uniprot.split("-")[0]));
  const tasks = [];
  for (const batch of group(pdbs, 24))
    tasks.push(async () => {
      const citations = await get(ebi2 + "api/pdb/entry/publications/" + batch.join(","));
      for (const row of rows) {
        const pdb = row.pdb.toLowerCase();
        if (!batch.includes(pdb)) continue;
        const papers = citations?.[pdb] || [];
        const paper = primaryPaper(papers);
        if (!paper) continue;
        if (/^[1-9]\d{0,9}$/.test(paper.pubmed_id)) row.pmid = String(paper.pubmed_id);
        if (/^10\.\d{4,9}\/[^\s\\]+$/i.test(paper.doi)) row.doi = paper.doi;
        if (/^\d{4}$/.test(paper.journal_info?.year)) row.year = Number(paper.journal_info.year);
        if (row.pmid || row.doi) Object.assign(row, paperFrom(paper));
      }
    });
  for (const batch of group(proteins, 60))
    tasks.push(async () => {
      const response = await get(
        "https://rest.uniprot.org/uniprotkb/accessions?accessions=" + batch.join(",") + "&fields=accession,gene_primary&format=json"
      );
      for (const p of response?.results || []) {
        const gene = text3(p.genes?.[0]?.geneName?.value);
        if (!gene || p.genes.length !== 1 || !batch.includes(p.primaryAccession)) continue;
        for (const r of rows) if (r.uniprot.split("-")[0] === p.primaryAccession) r.gene = gene;
      }
    });
  async function worker() {
    while (tasks.length) {
      try {
        await tasks.shift()();
      } catch {
        signal?.throwIfAborted();
        notes.add("部分文献或基因符号未取回");
      }
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  signal?.throwIfAborted();
  return {
    key: key2,
    rows,
    total: all.length,
    date: (/* @__PURE__ */ new Date()).toISOString(),
    partial: all.length > rows.length || notes.size > 0,
    note: [...notes].join("。")
  };
}

// src/host.js
var name = "chemlens";
var inject = ["skills", "tools", "fs", "workingDirectory"];
var provider = "dsh-chemlens";
var output = { schema: { type: "string" }, render: (_args, value) => [{ type: "text", text: value }] };
var str2 = (description, maxLength = 240) => ({ type: "string", maxLength, description, minLength: 1 });
var num2 = (description, minimum, maximum) => ({ type: "integer", minimum, maximum, description });
var flag2 = (description) => ({ type: "boolean", description });
var schema = (properties, required = []) => ({
  type: "object",
  properties,
  required,
  additionalProperties: false
});
var id2 = str2("一个原始名称、CAS、CID、ChEMBL、ChEBI、SMILES、InChI 或 InChIKey。", 4096);
var kind = {
  type: "string",
  enum: Object.keys(kinds).filter((k) => k !== "mol"),
  description: "默认自动识别，已知结构字符串可指定 smiles。"
};
var ids = {
  type: "array",
  items: id2,
  minItems: 1,
  maxItems: 20,
  description: "每个元素一条输入，可用空格竖线空格连接需交叉验证的名称与编号。"
};
var live = flag2("仅在用户允许联网查询公开标识时设为 true。默认 false，使用离线记录。");
var check2 = (v, msg) => {
  if (!v) throw Error(msg);
};
var getError = (e) => e.name === "TimeoutError" ? "联网超时，现有本地结果不变。" : e.name === "AbortError" ? "已取消联网。" : e instanceof TypeError || e instanceof SyntaxError ? "数据源连接失败或返回格式异常，请稍后再试。" : e.message;
var textOut = (x2) => {
  const s = JSON.stringify(x2);
  check2(s.length <= 62e3, "候选或实验记录过多，请减少条数或导出报告。");
  return s;
};
function loadDb() {
  const raw = readFileSync(new URL("./lib/client.data.js", import.meta.url), "utf8");
  return openDb(JSON.parse(raw.split("/*PAYLOAD*/")[1].split("/*END*/")[0]));
}
async function lookup(db, args, signal) {
  const arr = args.ids || [args.id];
  check2(
    Array.isArray(arr) && arr.length > 0 && arr.length <= 20 && arr.every((x2) => typeof x2 === "string" && x2.trim().length > 0 && x2.length <= 4096),
    "请提供 1–20 条名称或编号。"
  );
  check2(!args.live || arr.length === 1, "联网一次只发送一个公开标识。");
  const rows = await db.index.resolve(
    arr.map((input, i2) => ({ row: i2 + 1, input, kind: args.kind || "auto" }))
  );
  if (args.live) {
    const r = rows[0];
    if (!["conflict", "invalid", "ambiguous"].includes(r.status) && !r.input.includes(" | ")) {
      const q = queryFor(r);
      if (!q) return rows;
      try {
        const result = await onlineIdentity(q, signal);
        if (r.match && result.status === "unmatched") r.networkNote = "联网未找到对应结构。保留本地记录。";
        else rows[0] = reconcile(r, result);
      } catch (e) {
        signal?.throwIfAborted();
        r.networkNote = getError(e);
      }
    }
  }
  return rows;
}
function panelRoute() {
  let active = 0;
  const pending = /* @__PURE__ */ new Map();
  const send = (body, status = 200) => Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" }
  });
  return {
    path: endpoint,
    methods: ["POST"],
    requestBody: "buffered",
    async fetch(req) {
      if (req.method !== "POST" || req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json" || req.headers.get("sec-fetch-site") === "cross-site")
        return send({ error: "请在 DSH 内请求。" }, 403);
      if (active >= 5) return send({ error: "查询繁忙，请稍后再试。" }, 429);
      active++;
      try {
        const body = await req.text();
        check2(body.length <= 4096, "请求过长。");
        const x2 = JSON.parse(body), signal = AbortSignal.any([req.signal, AbortSignal.timeout(62e3)]);
        if (x2.op === "health") return send({ ok: true, result: { version: "0.2.0" } });
        if (x2.op === "identity") return send({ ok: true, result: await onlineIdentity(x2, signal) });
        if (x2.op === "structures") {
          check2(typeof x2.key === "string", "结构标识格式不正确。");
          return send({ ok: true, result: await fetchStructures(x2.key, { signal }) });
        }
        if (x2.op === "mechanisms") {
          check2(typeof x2.chembl === "string" && chemRE.test(x2.chembl), "请核对分子编号。");
          return send({ ok: true, result: await fetchMechanisms(x2.chembl, { signal }) });
        }
        for (const [id3, job] of pending) if (job.expires <= Date.now()) pending.delete(id3);
        if (x2.op === "annotations") {
          const job = pending.get(x2.id);
          check2(job && job.cm === x2.chembl && job.offset === x2.offset, "查询已过期，请刷新记录。");
          pending.delete(x2.id);
          return send({ ok: true, result: await job.load(signal) });
        }
        if (x2.op === "activity" || x2.op === "binding") {
          check2(
            typeof x2.chembl === "string" && chemRE.test(x2.chembl) && Number.isInteger(x2.offset) && x2.offset >= 0 && x2.offset <= 1e6,
            "请核对分子编号或分页参数。"
          );
          const data = await fetchActivities(x2.chembl, {
            signal,
            offset: x2.offset,
            limit: 100,
            binding: x2.op === "binding",
            timeoutMs: x2.progressive === true ? 42e3 : 27e3,
            defer: x2.progressive === true
          });
          if (!data.preview) return send({ ok: true, result: data });
          const id3 = randomUUID();
          while (pending.size >= 15) pending.delete(pending.keys().next().value);
          pending.set(id3, {
            cm: x2.chembl,
            offset: x2.offset,
            expires: Date.now() + 9e4,
            load: data.complete
          });
          return send({ ok: true, result: { ...data.preview, annotationId: id3 } });
        }
        throw Error("未知查询。");
      } catch (e) {
        return send({ ok: false, error: getError(e) }, 400);
      } finally {
        active--;
      }
    }
  };
}
async function workspace(ctx, exec, write) {
  const { signal } = exec;
  signal?.throwIfAborted();
  check2(!exec.host, "文件工具只操作本机工作区。");
  const cwd = exec.agent ? await ctx.workingDirectory.ensure(exec.agent, signal) : process.cwd();
  check2(cwd, "请先选择工作区。");
  const fs = ctx.fs, opts = { cwd, signal };
  const root = await fs.resolve(cwd, opts);
  const policy = ctx.get("sandboxPolicy")?.resolve(exec.agent ? { session: exec.agent.session } : {});
  if (write)
    check2(
      policy?.mode !== "read-only" && (fs.sandboxMode === void 0 || policy),
      "工作区只读或尚未获得写入权限。"
    );
  return { fs, root, opts, signal, policy };
}
async function inputFile(ctx, args, exec, write) {
  const env = await workspace(ctx, exec, write);
  const { fs, root, opts, signal } = env;
  const p = args.path;
  check2(
    typeof p === "string" && p.length <= 1024 && !/[\x00-\x1f]|^[\\/]{2}|(^|[\\/])\.\.([\\/]|$)/.test(p) && !p.replace(/^[a-z]:[\\/]/i, "").includes(":"),
    "请指定本机工作区内的表格。"
  );
  const format = extname(p).slice(1).toLowerCase();
  check2(["csv", "tsv", "xlsx", "sdf"].includes(format), "支持 CSV、TSV、XLSX 和 SDF。");
  const fp = await fs.resolve(p, opts);
  check2(fs.contains(root, fp), "输入超出工作区。");
  const stat = await fs.stat(fp, signal);
  check2(stat?.type === "file" && stat.size <= 12 * 1024 ** 2, "文件不存在或超过 12 MiB。");
  const bytes = await fs.readBytes(fp, signal, 12 * 1024 ** 2);
  const { sheet, idColumn, headerless } = args;
  return { env, data: { file: basename(p), bytes, options: { format, sheet, idColumn, headerless } } };
}
async function save(env, bytes, format) {
  const { fs, root, opts, signal, policy } = env;
  check2(["csv", "xlsx"].includes(format), "文件格式无效。");
  const file = "ChemLens-" + (/* @__PURE__ */ new Date()).toISOString().replace(/\D/g, "").slice(0, 14) + "-" + randomUUID().slice(0, 8) + "." + format;
  const target = await fs.resolve(file, opts);
  check2(fs.contains(root, target), "输出超出工作区。");
  signal?.throwIfAborted();
  await fs.writeBytes(target, bytes, { kind: "createIfAbsent" }, signal, policy);
  return {
    path: fs.processPath(target),
    bytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex")
  };
}
function apply(ctx) {
  const file = new URL("./skills/chemlens/SKILL.md", import.meta.url);
  const raw = readFileSync(file, "utf8").replaceAll("\r", "");
  const meta = {
    name,
    provider,
    source: "bundled",
    description: raw.match(/^description: (.+)$/m)[1],
    invocation: { userInvocable: true, modelInvocable: true },
    resourceBase: { kind: "directory", path: fileURLToPath(new URL(".", file)).replaceAll("\\", "/") }
  };
  ctx.skills.registerProvider(() => ({
    name: provider,
    async list() {
      return { complete: true, candidates: [{ ...meta, rank: 625, locator: fileURLToPath(file) }] };
    },
    async get(c) {
      if (c.name === name) return { ...meta, content: raw.split("\n---\n").slice(1).join("\n---\n") };
    }
  }));
  ctx.inject?.(["connection"], (c) => {
    c.effect(() => c.connection.fetch.register(panelRoute()), "ChemLens public data queries");
  });
  let service;
  function add(key2, description, parameters, fn) {
    ctx.tools.register({
      name: "chemlens_" + key2,
      description,
      parameters,
      output,
      async execute(args = {}, exec = {}) {
        const signal = exec.signal ? AbortSignal.any([exec.signal, AbortSignal.timeout(9e4)]) : AbortSignal.timeout(9e4);
        signal.throwIfAborted();
        const db = service ??= loadDb();
        return textOut(await fn(db, args, { ...exec, signal }));
      }
    });
  }
  add(
    "lookup",
    "批量核对名称、编号或结构，保留候选和冲突。默认离线，live 时仅一条。",
    schema({ ids, kind, live }, ["ids"]),
    async (db, a, e) => {
      const rows = await lookup(db, a, e.signal);
      return {
        meta: db.meta,
        stats: stats(rows),
        rows: rows.map(
          (r) => r.match ? { ...r, candidates: void 0, related: db.index.related(r.match).slice(0, 10) } : r
        )
      };
    }
  );
  add(
    "properties",
    "查询理化属性和本地 RDKit 描述符，未匹配的有效 SMILES 也可在本地计算。",
    schema({ id: id2, kind, live }, ["id"]),
    async (db, a, e) => {
      const [r] = await lookup(db, a, e.signal);
      if (!r.match) return r;
      const { structureData, problem } = await db.task("detail", { m: r.match });
      if (structureData) delete structureData.svg;
      return { row: { ...r, candidates: void 0 }, computed: structureData, problem };
    }
  );
  const activityFields = {
    id: id2,
    kind,
    live,
    targetId: str2("按靶点 ChEMBL ID 筛选"),
    organism: str2("靶点物种，使用数据库拉丁名"),
    standardType: str2("终点，如 IC50"),
    assayType: str2("B 结合，F 功能，T 毒性等"),
    q: str2("靶点、实验描述或文献关键词"),
    limit: num2("展示条数，默认 12", 1, 40),
    page: num2("已取回数据的展示页，从 1 开始", 1, 1e4),
    offset: num2("联网时的起始记录号，从 0 开始，每次取回至多 100 条", 0, 1e6)
  };
  for (const key2 of ["activity", "targets"])
    add(
      key2,
      key2 === "activity" ? "读取指定分子的 ChEMBL 测量、实验、文献与质量标记。未收录不等于无活性。" : "列出所取回的实验靶点及记录数，表型实验不能推定直接靶点。",
      schema(activityFields, ["id"]),
      async (db, a, e) => {
        let [r] = await lookup(db, { ...a, live: false }, e.signal);
        if (!r.match?.chembl && a.live) [r] = await lookup(db, a, e.signal);
        if (!r.match?.chembl) return { row: r, note: "当前未确认唯一的 ChEMBL 分子编号，未查询活性。" };
        const m = r.match, cm = m.chembl;
        let data = db.activities[cm], networkNote;
        if (a.live)
          try {
            data = await fetchActivities(cm, { signal: e.signal, limit: 100, offset: a.offset || 0 });
          } catch (error) {
            e.signal.throwIfAborted();
            networkNote = getError(error) + " 仅返回已有本地记录。";
          }
        if (!data) return { match: m, networkNote, note: "未收录离线实验样本，未判断活性。" };
        const { rows, ...coverage } = data;
        const filtered = filterRows(rows, a);
        const out = key2 === "targets" ? targets(filtered) : filtered;
        const limit = a.limit || 12, start = ((a.page || 1) - 1) * limit;
        return {
          compound: displayName(m),
          key: m.key,
          chembl: cm,
          networkNote,
          coverage,
          loaded: rows.length,
          matching: evidenceStats(filtered),
          items: out.length,
          rows: out.slice(start, start + limit),
          more: start + limit < out.length
        };
      }
    );
  add(
    "proteins",
    "按明确的化合物结构列出已报道互作蛋白、物种、证据类型、UniProt 及论文或数据库来源。抑制测量不单独证明直接结合。",
    schema(
      {
        id: id2,
        kind,
        live,
        q: str2("基因、UniProt、PDB 或文献标识"),
        organism: str2("蛋白物种拉丁名"),
        evidence: { type: "string", enum: Object.keys(proteinKinds) },
        limit: num2("每页蛋白数，默认 8", 1, 20),
        page: num2("结果页，从 1 开始", 1, 1e4)
      },
      ["id"]
    ),
    async (db, a, e) => {
      let [r] = await lookup(db, { ...a, live: false }, e.signal);
      if (a.live && !r.match?.chembl) [r] = await lookup(db, a, e.signal);
      if (!r.match || r.match.disputed) return { row: r, note: "未确认唯一身份，未关联蛋白。" };
      const m = r.match, cm = m.chembl, key2 = m.key;
      const ex = { ...db.proteins[key2] }, notes = [];
      if (a.live) {
        const tasks = { structures: () => fetchStructures(key2, { signal: e.signal }) };
        if (cm) {
          tasks.binding = () => fetchActivities(cm, { signal: e.signal, binding: true, timeoutMs: 34e3 });
          tasks.mechanisms = () => fetchMechanisms(cm, { signal: e.signal });
        }
        await Promise.all(
          Object.entries(tasks).map(async ([k, run]) => {
            try {
              const v = await run();
              if (v.rows.length || !ex[k]) ex[k] = v;
            } catch (err2) {
              e.signal.throwIfAborted();
              notes.push(k + " · " + getError(err2));
            }
          })
        );
      }
      const records = proteinRecords(
        cm,
        db.activities[cm]?.key === key2 ? db.activities[cm].rows : [],
        ex,
        key2
      );
      const groups2 = groupProteins(records, { q: a.q, kind: a.evidence, organism: a.organism });
      const limit = Math.min(20, Math.max(1, a.limit || 8)), start = Math.max(0, (a.page || 1) - 1) * limit;
      return {
        compound: displayName(m),
        key: key2,
        chembl: cm,
        items: groups2.length,
        notes,
        scope: "仅限已加载的公开证据。结构接触不等于生理效应，抑制测量不单独证明直接结合。",
        rows: groups2.slice(start, start + limit).map(({ rows, ...g }) => ({
          ...g,
          citations: g.citations.length,
          uniprotUrl: proteinURL(g.uniprot),
          count: rows.length,
          examples: rows.slice(0, 3).map((t) => ({
            kind: proteinKinds[t.kind],
            result: proteinText(t),
            source: t.source,
            reference: primarySource(t),
            pmid: t.pmid,
            doi: t.doi,
            paper: t.paper,
            journal: t.journal,
            record: t.pdb ? pdbURL(t.pdb) : t.mechanismId ? mechanismURL(t.mechanismId) : "https://www.ebi.ac.uk/chembl/api/data/activity.json?activity_id=" + t.id
          }))
        })),
        more: start + limit < groups2.length
      };
    }
  );
  const columns = {
    path: str2("本机工作区内的 CSV、TSV、XLSX 或 SDF。", 1024),
    sheet: str2("可见工作表名", 31),
    idColumn: str2("要核对的输入列名"),
    headerless: flag2("没有表头，默认 false。")
  };
  const format = { type: "string", enum: ["xlsx", "csv"], description: "Excel 八表或仅身份 CSV。" };
  add(
    "inspect",
    "仅检查文件中的可见工作表、列名与可识别类型。",
    schema(columns, ["path"]),
    async (db, a, e) => db.task("inspect", (await inputFile(ctx, a, e, false)).data)
  );
  add(
    "batch",
    "按本机文件逐行核对身份，在本机工作区新建报告。全程离线。",
    schema({ ...columns, format }, ["path"]),
    async (db, a, e) => {
      const { env, data } = await inputFile(ctx, a, e, true);
      const { rows, info } = await db.task("batch", data);
      return {
        stats: stats(rows),
        info,
        meta: db.meta,
        ...await save(env, db.makeReport(rows, {}, info, a.format), a.format || "xlsx")
      };
    }
  );
  add(
    "export",
    "按给定名单导出本地身份与离线实验。显式 live 可按单个公开分子补查一次最多 100 条活性。",
    schema({ ids, kind, format, live }, ["ids"]),
    async (db, a, e) => {
      const rows = await lookup(db, a, e.signal), extra = {};
      const cm = rows[0]?.match?.chembl;
      if (a.live && cm && a.format !== "csv")
        extra[cm] = await fetchActivities(cm, { limit: 100, signal: e.signal });
      return {
        stats: stats(rows),
        networkNote: rows[0]?.networkNote,
        meta: db.meta,
        ...await save(
          await workspace(ctx, e, true),
          db.makeReport(rows, extra, {}, a.format),
          a.format || "xlsx"
        )
      };
    }
  );
  add(
    "template",
    "在工作区新建一份 ChemLens 身份核对 Excel 模板。",
    schema({}),
    async (db, a, e) => save(await workspace(ctx, e, true), await db.task("template"), "xlsx")
  );
}
export {
  apply,
  inject,
  loadDb,
  name,
  panelRoute
};

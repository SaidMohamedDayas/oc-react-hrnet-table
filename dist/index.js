"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = void 0;
var _react = _interopRequireDefault(require("react"));
var _reactDataTableComponent = _interopRequireDefault(require("react-data-table-component"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
var HRnetTable = function HRnetTable(_ref) {
  var data = _ref.data;
  var columns = [{
    name: "First Name",
    selector: function selector(row) {
      return row.firstName;
    },
    sortable: true
  }, {
    name: "Last Name",
    selector: function selector(row) {
      return row.lastName;
    },
    sortable: true
  }, {
    name: "Start Date",
    selector: function selector(row) {
      return row.startDate;
    },
    sortable: true
  }, {
    name: "Department",
    selector: function selector(row) {
      return row.department;
    },
    sortable: true
  }, {
    name: "Date of Birth",
    selector: function selector(row) {
      return row.dateOfBirth;
    },
    sortable: true
  }, {
    name: "Street",
    selector: function selector(row) {
      return row.street;
    },
    sortable: true
  }, {
    name: "City",
    selector: function selector(row) {
      return row.city;
    },
    sortable: true
  }, {
    name: "State",
    selector: function selector(row) {
      return row.state;
    },
    sortable: true
  }, {
    name: "Zip Code",
    selector: function selector(row) {
      return row.zipCode;
    },
    sortable: true
  }];
  return /*#__PURE__*/_react["default"].createElement(_reactDataTableComponent["default"], {
    columns: columns,
    data: data,
    pagination: true,
    highlightOnHover: true,
    pointerOnHover: true,
    striped: true
  });
};
var _default = exports["default"] = HRnetTable;

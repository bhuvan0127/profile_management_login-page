sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller, MessageToast) => {
    "use strict";

    return Controller.extend("profilemanagementlogin.controller.View1", {
        onInit() {
            // Initialization logic if needed
        },

        onManagerLogin: function () {
            var sEmail = this.byId("emailInput").getValue();
            var sPassword = this.byId("passwordInput").getValue();

            if (sEmail && sPassword) {
                MessageToast.show("Authenticating Manager: " + sEmail);
                // TODO: Add your OData/CAPM login validation here
                // If successful: this.getOwnerComponent().getRouter().navTo("managerDashboard");
            } else {
                MessageToast.show("Please enter both email and password.");
            }
        },

        onEmployeeLogin: function () {
            var sEmail = this.byId("emailInput").getValue();
            var sPassword = this.byId("passwordInput").getValue();

            if (sEmail && sPassword) {
                MessageToast.show("Authenticating Employee: " + sEmail);
                // TODO: Add your OData/CAPM login validation here
                // If successful: this.getOwnerComponent().getRouter().navTo("employeeProfile");
            } else {
                MessageToast.show("Please enter both email and password.");
            }
        },

        onForgotPassword: function () {
            MessageToast.show("Redirecting to password recovery...");
        }
    });
});
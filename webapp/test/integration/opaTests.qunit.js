/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["profilemanagementlogin/test/integration/AllJourneys"
], function () {
	QUnit.start();
});

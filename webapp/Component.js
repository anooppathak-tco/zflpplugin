sap.ui.define([
	"sap/ui/core/Component"
], function(Component) {

	return Component.extend("hcm.fab.IconPlugin.Component", {

		init: function() {
			var rootPath = jQuery.sap.getModulePath("hcm.fab.IconPlugin");
			var sSrc = rootPath + "/LogoTCOmin.png";
			var aiImg = rootPath + "/AI2.jpg";
			sap.ui.getCore().byId("shell-header").setLogo(sSrc);
			const observer1 = new MutationObserver(()=>{
			const mTile = document.querySelector('div[aria-label*="HR AI Assist"]');
			if (mTile) {
				mTile.style.backgroundImage = "url('"+aiImg+"')";
				mTile.style.backgroundSize = "60% auto";
				mTile.style.backgroundRepeat = "no-repeat" ;
				mTile.style.backgroundPosition = "center";
				//observer1.disconnect();
			}
			});
			observer1.observe(document.body,{childList:true,subtree:true});
		}
	});
});
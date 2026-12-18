package games.godborn.seal;
import android.app.Activity;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
public final class Game extends Activity {
 private WebView game;
 private void immersive(){getWindow().getDecorView().setSystemUiVisibility(5894);}
 public void onWindowFocusChanged(boolean f){super.onWindowFocusChanged(f);if(f) immersive();}
 public void onCreate(Bundle b){
  super.onCreate(b); immersive();
  game=new WebView(this);game.setBackgroundColor(0xff271a13);
  WebSettings w=game.getSettings();
  w.setJavaScriptEnabled(true);w.setDomStorageEnabled(true);
  w.setAllowFileAccess(false);w.setAllowContentAccess(false);
  w.setBlockNetworkLoads(true);w.setTextZoom(100);
  game.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}
  });
  setContentView(game);game.loadUrl("file:///android_asset/index.html");
 }
 public void onBackPressed(){game.evaluateJavascript("if(window.backGame)backGame()",null);}
 protected void onPause(){game.evaluateJavascript("if(window.silence)silence()",null);game.onPause();super.onPause();}
 protected void onResume(){super.onResume();game.onResume();immersive();}
 protected void onDestroy(){game.destroy();super.onDestroy();}
}

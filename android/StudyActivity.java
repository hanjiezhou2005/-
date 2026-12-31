package cn.recall.mayuan;

import android.app.Activity;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.view.View;
import android.webkit.*;
import android.widget.FrameLayout;
import android.widget.Toast;
import java.io.*;
import java.nio.charset.StandardCharsets;

public final class StudyActivity extends Activity {
    private static final String HOME = "https://appassets.androidplatform.net/index.html";
    private WebView app;
    private ValueCallback<Uri[]> chooser;
    private String exportData;

    private void notice(String text) {
        Toast.makeText(this, text, Toast.LENGTH_LONG).show();
    }

    public final class Documents {
        @JavascriptInterface public void save(String name, String json) {
            runOnUiThread(() -> {
                if (exportData != null || !HOME.equals(app.getUrl())) return;
                exportData = json;
                Intent intent = new Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE).setType("application/json")
                    .putExtra(Intent.EXTRA_TITLE, name.replaceAll("[/\\\\]", "_") + ".json");
                try { startActivityForResult(intent, 1); }
                catch (Exception e) { exportData = null; notice("无法打开文件保存器"); }
            });
        }
    }

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        // WebView renders its page independently of View padding. Size the
        // whole browser surface inside the safe area, including touch targets.
        FrameLayout content = new FrameLayout(this);
        content.setBackgroundColor(0xffffffff);
        app = new WebView(this);
        content.addView(app, FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT);
        getWindow().setStatusBarColor(0xffffffff);
        getWindow().setNavigationBarColor(0xffffffff);
        content.setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
                | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        if (android.os.Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            content.setOnApplyWindowInsetsListener((view, insets) -> {
                android.graphics.Insets bars = insets.getInsets(android.view.WindowInsets.Type.systemBars()
                        | android.view.WindowInsets.Type.displayCutout() | android.view.WindowInsets.Type.ime());
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return android.view.WindowInsets.CONSUMED;
            });
        }
        // Android 8–10 use the platform's default fitted content area.
        setContentView(content);
        content.requestApplyInsets();
        WebSettings settings = app.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(false);
        app.addJavascriptInterface(new Documents(), "RecallAndroid");
        app.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest req) {
                String url = req.getUrl().toString();
                if (url.equals(HOME)) {
                    try { return new WebResourceResponse("text/html","UTF-8",getAssets().open("index.html")); }
                    catch (IOException ignored) {}
                }
                return new WebResourceResponse("text/plain","UTF-8",404,"Not Found",null,null);
            }
        });
        app.setWebChromeClient(new WebChromeClient() {
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (chooser != null) chooser.onReceiveValue(null);
                chooser = callback;
                Intent intent = new Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*");
                try { startActivityForResult(intent,2); }
                catch(Exception e) { chooser.onReceiveValue(null); chooser=null; notice("无法打开文件选择器"); }
                return true;
            }
        });
        app.loadUrl(HOME);
    }

    @Override protected void onActivityResult(int request, int result, Intent data) {
        super.onActivityResult(request,result,data);
        Uri uri = result == RESULT_OK && data != null ? data.getData() : null;
        if (uri != null && !"content".equals(uri.getScheme())) uri=null;
        if(request==2 && chooser!=null){
            chooser.onReceiveValue(uri==null?null:new Uri[]{uri});
            chooser=null;
        } else if (request==1) {
            String pending=exportData;
            exportData=null;
            if(uri==null)return;
            if(pending==null){notice("请重新导出备份");return;}
            final Uri dest=uri;
            new Thread(()->{
                try(OutputStream out=getContentResolver().openOutputStream(dest,"wt")){
                    out.write(pending.getBytes(StandardCharsets.UTF_8));
                }catch(Exception e){runOnUiThread(()->notice("保存失败，请重试"));return;}
                runOnUiThread(()->notice("文件已保存"));
            }).start();
        }
    }

    @Override public void onBackPressed() {
        app.evaluateJavascript("typeof mobileApp!=='undefined' && mobileApp.back()", handled->{
            if(!"true".equals(handled))moveTaskToBack(true);
        });
    }
}

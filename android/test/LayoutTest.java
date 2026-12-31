package cn.recall.mayuan;

import static org.junit.Assert.*;
import android.graphics.Insets;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.webkit.WebView;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.Robolectric;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.annotation.Config;

@RunWith(RobolectricTestRunner.class)
@Config(sdk=35, manifest=Config.NONE)
public class LayoutTest {
    private void check(View root,int width,int height,int status,int cutoutLeft,int cutoutTop,int navbar,int keyboard) {
        WindowInsets insets = new WindowInsets.Builder()
            .setInsets(WindowInsets.Type.statusBars(),Insets.of(0,status,0,0))
            .setInsets(WindowInsets.Type.displayCutout(),Insets.of(cutoutLeft,cutoutTop,0,0))
            .setInsets(WindowInsets.Type.navigationBars(),Insets.of(0,0,0,navbar))
            .setInsets(WindowInsets.Type.ime(),Insets.of(0,0,0,keyboard)).build();
        root.dispatchApplyWindowInsets(insets);
        root.measure(View.MeasureSpec.makeMeasureSpec(width, View.MeasureSpec.EXACTLY),
                View.MeasureSpec.makeMeasureSpec(height, View.MeasureSpec.EXACTLY));
        root.layout(0,0,width,height);
        View page=((ViewGroup)root).getChildAt(0);
        int top=Math.max(status,cutoutTop);
        int bottom=Math.max(navbar,keyboard);
        assertEquals(top,root.getPaddingTop());
        assertEquals(cutoutLeft,root.getPaddingLeft());
        assertEquals(bottom,root.getPaddingBottom());
        // Robolectric's WebView does not implement Chromium's setFrame.
        // Verify the actual size passed by FrameLayout to its WebView.
        assertEquals(width-cutoutLeft,page.getMeasuredWidth());
        assertEquals(height-top-bottom,page.getMeasuredHeight());
    }

    @Test public void webViewStaysInSafeArea() {
        StudyActivity activity=Robolectric.buildActivity(StudyActivity.class).setup().get();
        View root=((ViewGroup) activity.findViewById(android.R.id.content)).getChildAt(0);
        assertTrue(root instanceof android.widget.FrameLayout);
        ViewGroup container=(ViewGroup)root;
        View web=container.getChildAt(0);
        assertTrue(web instanceof WebView);
        ViewGroup.LayoutParams params=web.getLayoutParams();
        assertEquals(ViewGroup.LayoutParams.MATCH_PARENT,params.width);
        assertEquals(ViewGroup.LayoutParams.MATCH_PARENT,params.height);
        check(root,1280,2800,160,0,0,96,0);
        check(root,1280,2800,90,0,180,96,0);
        check(root,1280,2800,90,0,180,96,920);
        check(root,2800,1280,80,170,0,55,0);
        check(root,1280,2800,108,0,0,75,0);
    }
}

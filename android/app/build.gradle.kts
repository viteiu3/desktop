plugins {
    id("com.android.application")
}
android {
    namespace = "dev.androidport.preview"
    compileSdk = 35
    defaultConfig {
        applicationId = "dev.androidport.preview"
        minSdk = 26
        targetSdk = 35
        versionCode = 22001
        versionName = "2.2.0-preview.1"
    }
    sourceSets.getByName("main").assets.srcDir(rootProject.file("../dist-android"))
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
dependencies {
    implementation("androidx.webkit:webkit:1.12.1")
}

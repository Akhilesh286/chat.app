from django.db import migrations


class Migration(migrations.Migration):

    dependencies = [
        ("chat", "0003_align_chat_schema"),
    ]

    operations = [
        migrations.AlterModelOptions(
            name="conversation",
            options={"ordering": ["-created_at"]},
        ),
        migrations.AlterModelOptions(
            name="message",
            options={"ordering": ["created_at"]},
        ),
    ]

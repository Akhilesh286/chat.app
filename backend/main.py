import subprocess
import sys
import os

def run_daphne(host="127.0.0.1", port="8000"):
    """
    Runs Django ASGI app using Daphne
    """
    # Make sure DJANGO_SETTINGS_MODULE is set
    os.environ.setdefault("DJANGO_SETTINGS_MODULE", "config.settings")

    cmd = [
        sys.executable, "-m", "daphne",
        "-b", host,
        "-p", str(port),
        "config.asgi:application"
    ]

    try:
        subprocess.run(cmd, check=True)
    except subprocess.CalledProcessError as e:
        print("Failed to start Daphne:", e)


def main():
    print("Starting Django with Daphne...")
    run_daphne()


if __name__ == "__main__":
    main()